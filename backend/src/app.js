
const express = require('express');
const multer = require('multer');
const uploadfile = require('./services/storage.service');
const postModel = require('./model/post.model');

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-posts', upload.single('image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);


    const result = await uploadfile(req.file.buffer);

   const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,

   })


    res.status(201).json({
         message: 'Post created successfully',
          post 
    });
});
app.get('/get-posts', async (req, res) => {
    const posts = await postModel.find();
    res.status(200).json({
        message: 'Posts fetched successfully',
        posts
    });
});
module.exports = app;
