"use strict";
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.redirect("/public/index.html");
});

let classrooms = [
    { id: 1, number: "1102", name: "建築構造材料", day: "金曜", period: "2-3限" },
    { id: 2, number: "1102", name: "電気回路及び演習１", day: "金曜", period: "5-8限" },
]
let classroomNextId = 3;

app.get("/classrooms", (req, res) => {
    res.render('class', { data: classrooms });
})

app.get("/classrooms/create", (req, res) => {
    res.render('form_create');
});

app.get("/classrooms/:id", (req, res) => {
    const id = Number(req.params.id);
    const classroom = classrooms.find(c => c.id === id);
    if (classroom === undefined) {
        res.status(404).send("該当する授業がありません");
        return;
    }
    res.render('detail', { data: classroom });
});

app.post("/classrooms", (req, res) => {
    const id = classroomNextId;
    classroomNextId++;
    const number = req.body.number;
    const name = req.body.name;
    const day = req.body.day;
    const period = req.body.period;
    classrooms.push( { id: id, number: number, name: name, day: day, period: period } );
    res.redirect("/classrooms");
});

app.post("/classrooms/:id/delete", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < classrooms.length; i++) {
        if (classrooms[i].id == id) {
            classrooms.splice(i, 1);
        }
    }
    res.redirect("/classrooms");
});

app.get("/classrooms/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    let classroom;
    for (let i = 0; i < classrooms.length; i++) {
        if (classrooms[i].id == id) {
            classroom = classrooms[i];
        }
    }
    if (classroom === undefined) {
        res.status(404).send("該当する授業がありません");
        return;
    }
    res.render('form_edit', { data: classroom });
});

app.post("/classrooms/:id/update", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < classrooms.length; i++) {
        if (classrooms[i].id == id) {
            classrooms[i].number = req.body.number;
            classrooms[i].name = req.body.name;
            classrooms[i].day = req.body.day;
            classrooms[i].period = req.body.period;
        }
    }
    res.redirect("/classrooms/" + id);
});

let books = [
    { id: 1, title: "コンピュータシステムの理論と実装", author: "Noam Nisan, Shimon Schocken", genre: "技術書", status: "未読" },
    { id: 2, title: "ノルウェイの森", author: "村上春樹", genre: "小説", status: "読了" },
];
let bookNextId = 3;

app.get("/books", (req, res) => {
    res.render('book_list', { data: books });
});

app.get("/books/create", (req, res) => {
    res.render('book_form_create');
});

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    let book;
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            book = books[i];
        }
    }
    if (book === undefined) {
        res.status(404).send("該当する本がありません");
        return;
    }
    res.render('book_detail', { data: book });
});

app.post("/books", (req, res) => {
    const id = bookNextId;
    bookNextId++;
    const title = req.body.title;
    const author = req.body.author;
    const genre = req.body.genre;
    const status = req.body.status;
    books.push( { id: id, title: title, author: author, genre: genre, status: status } );
    res.redirect("/books");
});

app.post("/books/:id/delete", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            books.splice(i, 1);
        }
    }
    res.redirect("/books");
});

app.get("/books/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    let book;
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            book = books[i];
        }
    }
    if (book === undefined) {
        res.status(404).send("該当する本がありません");
        return;
    }
    res.render('book_form_edit', { data: book });
});

app.post("/books/:id/update", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            books[i].title = req.body.title;
            books[i].author = req.body.author;
            books[i].genre = req.body.genre;
            books[i].status = req.body.status;
        }
    }
    res.redirect("/books/" + id);
});

let records = [
    { id: 1, item: "アルバイト代", amount: "30000", type: "収入", date: "12月15日" },
    { id: 2, item: "教科書", amount: "3000", type: "支出", date: "12月20日" },
];
let recordNextId = 3;

app.get("/records", (req, res) => {
    res.render('record_list', { data: records });
});

app.get("/records/create", (req, res) => {
    res.render('record_form_create');
});

app.get("/records/:id", (req, res) => {
    const id = Number(req.params.id);
    let record;
    for (let i = 0; i < records.length; i++) {
        if (records[i].id == id) {
            record = records[i];
        }
    }
    if (record === undefined) {
        res.status(404).send("該当する収支がありません");
        return;
    }
    res.render('record_detail', { data: record });
});

app.post("/records", (req, res) => {
    const id = recordNextId;
    recordNextId++;
    const item = req.body.item;
    const amount = req.body.amount;
    const type = req.body.type;
    const date = req.body.date;
    records.push( { id: id, item: item, amount: amount, type: type, date: date } );
    res.redirect("/records");
});

app.post("/records/:id/delete", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < records.length; i++) {
        if (records[i].id == id) {
            records.splice(i, 1);
        }
    }
    res.redirect("/records");
});

app.get("/records/:id/edit", (req, res) => {
    const id = Number(req.params.id);
    let record;
    for (let i = 0; i < records.length; i++) {
        if (records[i].id == id) {
            record = records[i];
        }
    }
    if (record === undefined) {
        res.status(404).send("該当する収支がありません");
        return;
    }
    res.render('record_form_edit', { data: record });
});

app.post("/records/:id/update", (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < records.length; i++) {
        if (records[i].id == id) {
            records[i].item = req.body.item;
            records[i].amount = req.body.amount;
            records[i].type = req.body.type;
            records[i].date = req.body.date;
        }
    }
    res.redirect("/records/" + id);
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));