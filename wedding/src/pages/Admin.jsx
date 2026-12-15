import { api } from "../services/api";
import { useEffect, useState } from "react";
import { canMessageGuest, statuses, messageFor } from "../services/model";
import Field from "../components/Field";
import GuestCounts from "../components/GuestCounts";
import MessageExamples from "../components/MessageExamples";
const blank = {
  name: "",
  phone: "",
  side: "tal",
  maxAdults: 1,
};
const messageLabels = {
  initial: "הזמנה ראשונית",
  pending: "תזכורת לטרם השיבו",
  maybe: "תזכורת למסמני אולי",
};

function MessageHistory({ sent = [] }) {
  const counts = Object.fromEntries(
    Object.keys(messageLabels).map((type) => [
      type,
      sent.filter((entry) => entry.type === type).length,
    ]),
  );
  const unknown = sent.length - counts.initial - counts.pending - counts.maybe;

  return (
    <>
      <strong>הודעות שנשלחו: {sent.length}</strong>
      {Object.entries(messageLabels).map(
        ([type, label]) =>
          counts[type] > 0 && (
            <small key={type} className="block">
              {label}: {counts[type]}
            </small>
          ),
      )}
      {unknown > 0 && <small className="block">סוג לא רשום: {unknown}</small>}
    </>
  );
}

export default function Admin() {
  const [guests, setGuests] = useState([]),
    [event, setEvent] = useState(null),
    [tab, setTab] = useState("guests"),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [search, setSearch] = useState(""),
    [filter, setFilter] = useState("all"),
    [side, setSide] = useState("all"),
    [messageCount, setMessageCount] = useState("all"),
    [selectedIds, setSelectedIds] = useState([]),
    [edit, setEdit] = useState(null),
    [type, setType] = useState("initial"),
    [style, setStyle] = useState("casual"),
    [copied, setCopied] = useState(null),
    [queueMode, setQueueMode] = useState(false),
    [skippedByType, setSkippedByType] = useState({}),
    [busy, setBusy] = useState(false);
  async function reload() {
    const [g, e] = await Promise.all([api.list(), api.event()]);
    setGuests(g);
    setEvent(e);
  }
  useEffect(() => {
    const update = (e) => {
      reload();
      if (e.detail) {
        setFilter("all");
        setSearch("");
        setSide("all");
        setMessageCount("all");
        setTab("guests");
        requestAnimationFrame(() => {
          const table = document.querySelector(".tablewrap");
          const selected = table?.querySelector(".linked");
          if (selected) table.scrollTop += selected.getBoundingClientRect().top - table.getBoundingClientRect().top - table.querySelector("thead").offsetHeight;
        });
      }
    };
    parent.addEventListener("rsvp-change", update);
    reload().catch(() => setError("טעינת הנתונים נכשלה"));
    const unsubscribe = () => parent.removeEventListener("rsvp-change", update);
    window.addEventListener("pagehide", unsubscribe, { once: true });
    return unsubscribe;
  }, []);
  async function action(fn, msg) {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      await fn();
      await reload();
      setNotice(msg);
    } catch (e) {
      setError(e.message || "הפעולה נכשלה");
    } finally {
      setBusy(false);
    }
  }
  const messageCounts = [
    ...new Set([
      0,
      ...guests.map((guest) => guest.sent?.length ?? 0),
      ...(messageCount === "all" ? [] : [Number(messageCount)]),
    ]),
  ].sort((a, b) => a - b);
  const shown = guests.filter(
    (g) =>
      (g.name + " " + g.phone).includes(search) &&
      (filter === "all" || (g.response?.status || "pending") === filter) &&
      (side === "all" || g.side === side) &&
      (messageCount === "all" ||
        (g.sent?.length ?? 0) === Number(messageCount)),
  );
  const selection = new Set(selectedIds);
  const selectedGuests = guests.filter((guest) => selection.has(guest.id));
  const recipients = guests.filter((guest) => canMessageGuest(guest, type));
  const unsent = recipients.filter(
    (guest) => !guest.sent?.some((entry) => entry.type === type),
  );
  const skipped = skippedByType[type] ?? [];
  const queue = [
    ...unsent.filter((guest) => !skipped.includes(guest.id)),
    ...skipped
      .map((id) => unsent.find((guest) => guest.id === id))
      .filter(Boolean),
  ];
  const visibleRecipients = queueMode ? queue.slice(0, 1) : recipients;
  const yes = guests.filter((g) => g.response?.status === "yes");
  const sum = (k) => yes.reduce((n, g) => n + (g.response[k] || 0), 0);
  const counts = Object.fromEntries(
    Object.keys(statuses).map((s) => [
      s,
      guests.filter((g) => (g.response?.status || "pending") === s).length,
    ]),
  );
  function link(g) {
    return `demo / ${g.name}`;
  }
  function deleteGuest(guest) {
    if (
      busy ||
      !window.confirm(
        `למחוק את ההזמנה של ${guest.name}? התשובה שנשמרה תימחק והקישור האישי יבוטל.`,
      )
    )
      return;

    return action(async () => {
      await api.deleteGuest(guest.id);
      setGuests((current) => current.filter(({ id }) => id !== guest.id));
      setSelectedIds((current) => current.filter((id) => id !== guest.id));
    }, "המוזמן נמחק");
  }
  function removeGuests() {
    const count = selectedGuests.length;
    if (
      busy ||
      !count ||
      !window.confirm(
        `למחוק ${count} הזמנות? התשובות שנשמרו יימחקו והקישורים האישיים יבוטלו.`,
      )
    )
      return;

    return action(async () => {
      const deleted = new Set();
      // Limit concurrent calls while keeping each invitation and its link atomic.
      for (let start = 0; start < count; start += 8) {
        const batch = selectedGuests.slice(start, start + 8);
        const results = await Promise.allSettled(
          batch.map(async ({ id }) => api.deleteGuest(id)),
        );
        results.forEach(({ status }, index) => {
          if (status === "fulfilled") deleted.add(batch[index].id);
        });
      }
      setGuests((current) => current.filter(({ id }) => !deleted.has(id)));
      setSelectedIds((current) => current.filter((id) => !deleted.has(id)));
      if (deleted.size !== count) {
        const currentGuests = await api.list().catch(() => null);
        if (currentGuests) setGuests(currentGuests);
        throw Error(
          `המחיקה אושרה עבור ${deleted.size} מתוך ${count} הזמנות. אפשר לנסות שוב עבור ההזמנות שנותרו.`,
        );
      }
    }, `נמחקו ${count} הזמנות`);
  }
  function copyRecipientText(id, text) {
    setCopied({ id, feedback: text });
  }
  function skipRecipient(id) {
    setCopied(null);
    setSkippedByType((current) => ({
      ...current,
      [type]: [...(current[type] ?? []).filter((entry) => entry !== id), id],
    }));
  }

  function markRecipientSent(id) {
    return action(async () => {
      await api.markSent(id, type);
      setCopied(null);
      setGuests((current) =>
        current.map((guest) =>
          guest.id === id
            ? { ...guest, sent: [...(guest.sent ?? []), { type }] }
            : guest,
        ),
      );
    }, "השליחה סומנה ידנית");
  }

  return (
    <div className="admin">
      <header className="adminhead">
        <div>
          ט & ר / הדגמה מקומית
          <h1>כל השמחה, במקום אחד.</h1>
        </div>
        <div></div>
      </header>
      <nav className="tabs">
        {[
          ["guests", "מוזמנים ואישורי הגעה"],
          ["messages", "הזמנות ותזכורות"],
          ["event", "פרטי האירוע"],
        ].map(([id, label]) => (
          <button
            key={id}
            aria-current={tab === id ? "page" : undefined}
            className={tab === id ? "active" : ""}
            onClick={() => {
              setTab(id);
              if (id === "messages")
                reload().catch(() => setError("טעינת הנתונים נכשלה"));
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="success">
          {notice}
        </p>
      )}
      {!event ? (
        <p>טוענים נתונים…</p>
      ) : (
        <>
          <section className="stats">
            {Object.entries(statuses).map(([s, label]) => (
              <div className="card" key={s}>
                <small>{label} · הזמנות</small>
                <strong>{counts[s]}</strong>
              </div>
            ))}
            <div className="card">
              <small>מגיעים בפועל</small>
              <strong>{sum("adults") + sum("children") + sum("under5")}</strong>
              <small>
                {sum("adults")} מבוגרים · {sum("children")} ילדים ·{" "}
                {sum("under5")} מתחת ל־5
              </small>
            </div>
          </section>
          {tab === "guests" && (
            <section className="card">
              <div className="toolbar">
                <h2>
                  המוזמנים שלנו <small>({guests.length})</small>
                </h2>
                <button
                  className="button"
                  onClick={() => setEdit({ ...blank })}
                >
                  ＋ הוספת מוזמן
                </button>
              </div>
              <div className="toolbar">
                <input
                  aria-label="חיפוש מוזמנים"
                  placeholder="חיפוש לפי שם או טלפון…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <select
                  aria-label="סינון תשובות"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">כל התשובות</option>
                  {Object.entries(statuses).map(([k, v]) => (
                    <option value={k} key={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="סינון צד"
                  value={side}
                  onChange={(e) => setSide(e.target.value)}
                >
                  <option value="all">שני הצדדים</option>
                  <option value="tal">הצד של טל</option>
                  <option value="ron">הצד של רון</option>
                </select>
                <select
                  aria-label="סינון לפי מספר הודעות שנשלחו"
                  value={messageCount}
                  onChange={(e) => setMessageCount(e.target.value)}
                >
                  <option value="all">כל כמויות ההודעות</option>
                  {messageCounts.map((count) => (
                    <option key={count} value={count}>
                      {count === 1
                        ? "הודעה אחת נשלחה"
                        : `${count} הודעות נשלחו`}
                    </option>
                  ))}
                </select>
              </div>
              <div
                className="toolbar"
                role="group"
                aria-label="בחירת מוזמנים למחיקה"
              >
                <button
                  type="button"
                  disabled={
                    busy ||
                    !guests.length ||
                    selectedGuests.length === guests.length
                  }
                  onClick={() => setSelectedIds(guests.map(({ id }) => id))}
                >
                  בחירת כל המוזמנים ({guests.length})
                </button>
                {selectedGuests.length > 0 && (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setSelectedIds([])}
                    >
                      ניקוי בחירה
                    </button>
                    <button
                      type="button"
                      className="delete-guest"
                      disabled={busy}
                      onClick={removeGuests}
                    >
                      מחיקת הנבחרים ({selectedGuests.length})
                    </button>
                  </>
                )}
              </div>
              <div
                className="tablewrap"
                role="region"
                aria-label="טבלת מוזמנים"
                tabIndex={0}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope="col">בחירה</th>
                      {[
                        "שם",
                        "צד",
                        "תשובה",
                        "מכסת מבוגרים",
                        "מגיעים",
                        "הודעות ותזכורות",
                        "פעולות",
                      ].map((x) => (
                        <th key={x}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(document.body.dataset.mode === "summary"
                      ? shown.filter((g) => g.token === parent.rsvpActive)
                      : shown
                    ).map((g) => (
                      <tr
                        key={g.id}
                        className={
                          g.token === parent.rsvpActive ? "linked" : ""
                        }
                      >
                        <td>
                          <input
                            type="checkbox"
                            aria-label={`בחירה למחיקה של ${g.name}`}
                            checked={selection.has(g.id)}
                            disabled={busy}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              setSelectedIds((current) =>
                                checked
                                  ? [...current, g.id]
                                  : current.filter((id) => id !== g.id),
                              );
                            }}
                          />
                        </td>
                        <td>
                          <strong>{g.name}</strong>
                          <small className="block">{g.phone}</small>
                        </td>
                        <td>{g.side === "tal" ? "טל" : "רון"}</td>
                        <td>
                          <span
                            className={`badge ${g.response?.status || "pending"}`}
                          >
                            {statuses[g.response?.status || "pending"]}
                          </span>
                        </td>
                        <td>{g.maxAdults}</td>
                        <td>
                          {g.response ? (
                            <GuestCounts
                              adults={g.response.adults}
                              children={g.response.children}
                              under5={g.response.under5}
                            />
                          ) : (
                            "טרם השיבו"
                          )}
                          {g.response?.note && (
                            <small className="block">{g.response.note}</small>
                          )}
                        </td>
                        <td>
                          <MessageHistory sent={g.sent} />
                        </td>
                        <td>
                          <button onClick={() => setEdit({ ...g })}>
                            עריכה
                          </button>{" "}
                          <button
                            onClick={() =>
                              parent.dispatchEvent(
                                new CustomEvent("rsvp-open", {
                                  detail: g.token,
                                }),
                              )
                            }
                          >
                            פתיחת הזמנה
                          </button>{" "}
                          <button
                            type="button"
                            className="delete-guest"
                            aria-label={`מחיקת ההזמנה של ${g.name}`}
                            disabled={busy}
                            onClick={() => deleteGuest(g)}
                          >
                            מחיקה
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!shown.length && <p>לא נמצאו מוזמנים.</p>}
              </div>
            </section>
          )}
          {tab === "messages" && (
            <section className="card">
              <h2>קצת אהבה, ישר לוואטסאפ</h2>
              <p>
                העתיקו את המספר לחיפוש ב־WhatsApp ואת ההודעה להדבקה בצ׳אט. סמנו
                שליחה לאחר ששלחתם בפועל.
              </p>
              <div className="grid3">
                <Field label="תבנית">
                  <select
                    value={type}
                    onChange={(e) => {
                      setType(e.target.value);
                      setCopied(null);
                    }}
                  >
                    {Object.entries(messageLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="סגנון">
                  <select
                    value={style}
                    onChange={(e) => {
                      setStyle(e.target.value);
                      setCopied(null);
                    }}
                  >
                    <option value="casual">קליל ואישי</option>
                    <option value="formal">רשמי ואלגנטי</option>
                  </select>
                </Field>
              </div>
              <MessageExamples
                event={event}
                type={type}
                style={style}
                onSelect={(next) => {
                  setStyle(next);
                  setCopied(null);
                }}
              />
              <div className="toolbar">
                <h3>{queueMode ? "תור שליחה" : "הודעות אישיות למוזמנים"}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setCopied(null);
                    setQueueMode(!queueMode);
                  }}
                >
                  {queueMode ? "חזרה לרשימת המוזמנים" : "התחלת תור שליחה"}
                </button>
              </div>
              {queueMode && (
                <p aria-live="polite">
                  {queue.length
                    ? `נותרו בתור: ${queue.length} · הבא בתור: ${queue[0].name}`
                    : "אין עוד מוזמנים בתור לתבנית הזו."}
                </p>
              )}
              {!queueMode && !recipients.length && (
                <p>אין מוזמנים מתאימים לתבנית הזו.</p>
              )}
              {visibleRecipients.map((guest) => {
                const phone = guest.phone?.trim();
                return (
                  <div className="recipient" key={guest.id}>
                    <div className="recipient-info">
                      <strong>{guest.name}</strong>
                      <small className="block">
                        אישורי שליחה: {guest.sent?.length || 0}
                      </small>
                    </div>
                    <div className="recipient-actions">
                      <button
                        type="button"
                        className="button"
                        onClick={() =>
                          copyRecipientText(
                            guest.id,
                            messageFor(guest, event, type, style, link(guest)),
                            "ההודעה הועתקה",
                          )
                        }
                      >
                        תצוגת הודעה
                      </button>
                      <button
                        type="button"
                        disabled={!phone}
                        onClick={() =>
                          copyRecipientText(guest.id, phone, "המספר הועתק")
                        }
                      >
                        תצוגת מספר
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => markRecipientSent(guest.id)}
                      >
                        {queueMode ? "סימון כנשלחה והבא" : "סימון כנשלחה"}
                      </button>
                      {queueMode && (
                        <button
                          type="button"
                          disabled={busy || queue.length < 2}
                          onClick={() => skipRecipient(guest.id)}
                        >
                          דילוג להמשך התור
                        </button>
                      )}
                    </div>
                    {copied?.id === guest.id && (
                      <small className="recipient-feedback" role="status">
                        {copied.feedback}
                      </small>
                    )}
                  </div>
                );
              })}
            </section>
          )}
          {tab === "event" && (
            <section className="card">
              <h2>פרטי היום שלנו</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  action(() => api.saveEvent(event), "פרטי האירוע נשמרו");
                }}
              >
                <div className="grid3">
                  {[
                    ["names", "שמות הזוג"],
                    ["date", "תאריך", "date"],
                    ["time", "קבלת פנים", "time"],
                    ["venue", "אולם"],
                    ["address", "כתובת"],
                    ["parking", "חניה"],
                  ].map(([k, l, t]) => (
                    <Field key={k} label={l}>
                      <input
                        required
                        type={t || "text"}
                        value={event[k]}
                        onChange={(e) =>
                          setEvent({ ...event, [k]: e.target.value })
                        }
                      />
                    </Field>
                  ))}
                </div>
                <p>לשינוי האיור, עדכנו את הנתיב שלו בפרטי האירוע.</p>
                <button disabled={busy} className="button">
                  שמירת פרטי האירוע
                </button>
              </form>
            </section>
          )}
        </>
      )}
      {edit && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-title"
        >
          <form
            className="card"
            onSubmit={(e) => {
              e.preventDefault();
              action(async () => {
                await api.saveGuest(edit);
                setEdit(null);
              }, "ההזמנה נשמרה");
            }}
          >
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <h2 id="edit-title">{edit.id ? "עריכת הזמנה" : "הזמנה חדשה"}</h2>
            <Field label="שם">
              <input
                autoFocus
                required
                maxLength="120"
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </Field>
            <Field label="טלפון">
              <input
                type="tel"
                value={edit.phone}
                onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
              />
            </Field>
            <Field label="צד">
              <select
                value={edit.side}
                onChange={(e) => setEdit({ ...edit, side: e.target.value })}
              >
                <option value="tal">טל</option>
                <option value="ron">רון</option>
              </select>
            </Field>
            <Field label="מכסת מבוגרים">
              <input
                type="number"
                min="1"
                max="20"
                required
                value={edit.maxAdults}
                onChange={(e) =>
                  setEdit({ ...edit, maxAdults: Number(e.target.value) })
                }
              />
            </Field>
            <p>בן/בת זוג נכללים במכסת המבוגרים. ברירת המחדל היא מבוגר אחד.</p>
            <button className="button" disabled={busy}>
              שמירה
            </button>{" "}
            <button type="button" onClick={() => setEdit(null)}>
              ביטול
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
