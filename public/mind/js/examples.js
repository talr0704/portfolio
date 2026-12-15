// Portfolio examples use standard Python Turtle commands.
export const pythonProjects = [
  [
    "Neon spiral",
    `import turtle
screen = turtle.Screen()
t = turtle.Turtle()

angle = 91
colors = ["#50f2de", "#ffd15c",
          "#fa709e", "#9887ff"]

screen.bgcolor("#191633")
t.hideturtle()
t.speed(0)
t.pensize(2)

for step in range(160):
    t.color(colors[step % 4])
    t.forward(step * 1.65)
    t.right(angle)
`,
  ],
  [
    "Pixel cat",
    `import turtle
screen = turtle.Screen()
t = turtle.Turtle()

screen.bgcolor("#ffe098")
t.hideturtle()
t.speed(0)
t.penup()

fur = "#38304a"
palette = {"x": fur, "o": "#ff887d",
           "*": "#fbf5df"}

cat = [
  ".x.......x.",
  ".xx.....xx.",
  ".xox...xox.",
  ".xxxxxxxxx.",
  "xxxxxxxxxxx",
  "xxx*xxx*xxx",
  "xxx*xxx*xxx",
  "xoxxxoxxxox",
  ".xxxxxxxxx.",
  "...xxxxx...",
  "..xxxxxxx..",
  "..xx...xx.."
]

for row, line in enumerate(cat):
    for col, pixel in enumerate(line):
        if pixel != ".":
            t.goto((col-5.5)*30, (6-row)*30)
            t.color(palette[pixel])
            t.begin_fill()
            for side in range(4):
                t.forward(30)
                t.right(90)
            t.end_fill()
`,
  ],
  [
    "Catch the sun",
    `import turtle
screen = turtle.Screen()
t = turtle.Turtle()
import random

screen.bgcolor("#14516a")
t.hideturtle()
t.speed(0)
t.penup()
radius = 32
x, y = 0, 0
score = 0

def draw():
    t.clear()
    for i in range(28):
        t.goto(i * 17 - 225, i**3 % 390 - 195)
        t.dot(3 + i % 4, "#5299a9")
    t.goto(0, 150)
    t.color("white")
    t.write("Score: " + str(score),
            align="center",
            font=("Arial", 20, "bold"))
    t.goto(x, y)
    t.dot(radius * 3, "#237e8b")
    t.dot(radius * 2, "#ffca54")
    t.goto(0, -180)
    t.write("Tap the sun!",
            align="center",
            font=("Arial", 16, "normal"))

def catch(x_click, y_click):
    global x, y, score
    dx = x_click - x
    dy = y_click - y
    if dx**2 + dy**2 <= radius**2:
        score += 1
        x = random.randint(-140, 140)
        y = random.randint(-100, 100)
        draw()

draw()
screen.onclick(catch)
`,
  ],
].map(([title, source], i) => ({
  id: "p" + (3 + i),
  title,
  type: "python",
  code: { "main.py": source },
  createdAt: Date.now() + 3000 - i * 1000,
}));
