import {
  canMessageGuest,
  defaultEvent,
  token,
  validateResponse,
} from "./model";
import { validateGuest, validateEvent } from "../../functions/model.js";

function initial() {
  return {
    event: defaultEvent,
    guests: Array.from({ length: 32 }, (_, i) => {
      const id = "sample-" + (i + 1);
      const status = [null, "yes", "maybe", "no", "yes", "yes", null, "yes"][
        i % 8
      ];
      const maxAdults = [3, 2, 1, 1, 2, 1, 2, 2][i % 8];
      return {
        id,
        token: id,
        name:
          [
            "משפחת ענן",
            "זוג אביב",
            "אור שמש",
            "גל פרח",
            "משפחת גפן",
            "טל שקד",
            "זוג שחר",
            "משפחת נחל",
          ][i % 8] +
          " " +
          (1 + Math.floor(i / 8)),
        phone: "demo-" + (100 + i),
        side: i % 3 ? "tal" : "ron",
        maxAdults,
        response: status
          ? {
              status,
              adults: status === "no" ? 0 : maxAdults,
              children: i % 8 === 4 ? 2 : 0,
              under5: i % 8 === 7 ? 1 : 0,
              note:
                i % 8 === 4
                  ? "מנה ללא גלוטן"
                  : i % 8 === 1
                    ? "מנה טבעונית אחת"
                    : "",
            }
          : null,
        sent: i % 3 ? [{ type: "initial" }] : [],
      };
    }),
  };
}
function read() {
  return (parent.rsvpSample ??= initial());
}
function write(db, reply) {
  parent.rsvpSample = db;
  parent.dispatchEvent(new CustomEvent("rsvp-change", { detail: reply }));
}
export const api = {
  event: async () => read().event,
  guest: async (t) => {
    const g = read().guests.find((g) => g.token === t);
    if (!g) throw Error("הקישור אינו תקין");
    return g;
  },
  respond: async (t, data) => {
    const db = read(),
      g = db.guests.find((g) => g.token === t);
    if (!g) throw Error("הקישור אינו תקין");
    g.response = validateResponse(data, g);
    write(db, t);
  },
  list: async () => structuredClone(read().guests),
  saveGuest: async (g) => {
    const valid = validateGuest(g);
    const db = read();
    const i = db.guests.findIndex((x) => x.id === g.id);
    const old = i >= 0 ? db.guests[i] : null;
    if (old?.response && old.response.adults > valid.maxAdults)
      throw Error("המכסה נמוכה מהתשובה שכבר ניתנה");
    const next = {
      ...old,
      ...valid,
      id: g.id || token(),
      token: old?.token || token(),
      sent: old?.sent || [],
    };
    if (i < 0) db.guests.push(next);
    else db.guests[i] = next;
    write(db);
  },
  deleteGuest: async (id) => {
    const db = read();
    db.guests = db.guests.filter((guest) => guest.id !== id);
    write(db);
  },
  saveEvent: async (event) => {
    const db = read();
    db.event = { ...db.event, ...validateEvent(event) };
    write(db);
  },
  markSent: async (id, type) => {
    const db = read(),
      g = db.guests.find((g) => g.id === id);
    if (!g || !canMessageGuest(g, type))
      throw Error("מסטטוס ההגעה הנוכחי אי אפשר לסמן הודעה מסוג זה.");
    g.sent = [...(g.sent || []), { type, at: new Date().toISOString() }];
    write(db);
  },
};
