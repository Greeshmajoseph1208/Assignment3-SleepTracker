let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model
let Sleep = require('../models/sleep');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Sleeplist = await Sleep.find();
        res.render('Sleep/list',{
            title:'Sleep Records',
            Sleeplist:Sleeplist
        })
    }
    catch(err){
        console.log(err);
         res.render('Sleep/list',{
        error:'Error on Server'
    })
    }
})

/* Create Operation */

/* Get Operation */
router.get('/add', async(req,res,next)=>{
    try{
        res.render('Sleep/add',{
            title:'Add Sleep Record'
        });
    }
    catch(err){
        console.error(err);
         res.render('Sleep/list',{
        error:'Error on Server'
    })
    }
});

/* Post Operation */
router.post('/add', async(req,res,next)=>{
    try{
        let newSleep = Sleep({
            "date":req.body.date,
            "bedtime":req.body.bedtime,
            "wakeUpTime":req.body.wakeUpTime,
            "quality":req.body.quality,
            "notes":req.body.notes
        });

        await Sleep.create(newSleep).then(()=>{
            res.redirect('/sleep');
        });
    }
    catch(err){
        console.error(err);
         res.render('Sleep/list',{
        error:'Error on Server'
    })
    }
});

/* Update Operation */

router.get('/edit/:id', async(req,res,next)=>{
    try{
        const id = req.params.id;
        const sleepToEdit = await Sleep.findById(id);

        res.render('Sleep/edit',{
            title:'Edit Sleep Record',
            Sleep:sleepToEdit
        })
    }
    catch(err){
        console.error(err);
         res.render('Sleep/list',{
        error:'Error on Server'
    })
    }
});

/* Post Operation */
router.post('/edit/:id', async(req,res,next)=>{
    try{
        let id = req.params.id;
        let updatedSleep = Sleep({
            "_id":id,
            "date":req.body.date,
            "bedtime":req.body.bedtime,
            "wakeUpTime":req.body.wakeUpTime,
            "quality":req.body.quality,
            "notes":req.body.notes
        });

        await Sleep.findByIdAndUpdate(id,updatedSleep).then(()=>{
            res.redirect('/sleep');
        })
    }
    catch(err){
        console.error(err);
         res.render('Sleep/list',{
        error:'Error on Server'
    })
    }
});

/* Delete Operation */
router.get('/delete/:id', async(req,res,next)=>{
    try{
        let id = req.params.id;

        Sleep.deleteOne({_id:id}).then(()=>{
            res.redirect('/sleep');
        })
    }
    catch(err){
        console.error(err);
        res.render('Sleep/list',{
            error:'Error on Server'
        })
        
    }
});

module.exports = router;