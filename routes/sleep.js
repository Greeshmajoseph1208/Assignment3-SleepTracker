let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Connect router with the model
let Sleep = require('../models/sleep');

/* Read Operation */
router.get('/', async (req, res, next) => {
    try {
        const Sleeplist = await Sleep.find();

        res.render('sleep/list', {
            title: 'Sleep Records',
            Sleeplist: Sleeplist
        });
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

/* Create Operation */

/* Get Operation */
router.get('/add', async (req, res, next) => {
    try {
        res.render('sleep/add', {
            title: 'Add Sleep Record'
        });
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

/* Post Operation */
router.post('/add', async (req, res, next) => {
    try {
        let newSleep = Sleep({
            "date": req.body.date,
            "bedtime": req.body.bedtime,
            "wakeUpTime": req.body.wakeUpTime,
            "quality": req.body.quality,
            "notes": req.body.notes
        });

        await Sleep.create(newSleep);
        res.redirect('/sleep');
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

/* Update Operation */

/* Get Operation */
router.get('/edit/:id', async (req, res, next) => {
    try {
        const id = req.params.id;
        const sleepToEdit = await Sleep.findById(id);

        res.render('sleep/edit', {
            title: 'Edit Sleep Record',
            Sleep: sleepToEdit
        });
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

/* Post Operation */
router.post('/edit/:id', async (req, res, next) => {
    try {
        let id = req.params.id;

        let updatedSleep = Sleep({
            "_id": id,
            "date": req.body.date,
            "bedtime": req.body.bedtime,
            "wakeUpTime": req.body.wakeUpTime,
            "quality": req.body.quality,
            "notes": req.body.notes
        });

        await Sleep.findByIdAndUpdate(id, updatedSleep);
        res.redirect('/sleep');
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

/* Delete Operation */
router.get('/delete/:id', async (req, res, next) => {
    try {
        let id = req.params.id;

        await Sleep.deleteOne({ _id: id });
        res.redirect('/sleep');
    }
    catch (err) {
        console.error(err);
        next(err);
    }
});

module.exports = router;