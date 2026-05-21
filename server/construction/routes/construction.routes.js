const express = require('express')
const router = express.Router()
const constructionController = require('../controller/construction.controller');
const contsructionCotroller = require('../controller/construction.controller');

router.post('/add-construction-item', constructionController.addConstructionItem);

router.get('/list-all-constructionItem', constructionController.getAllConstructionItems);

router.delete("/delete-construction-item/:id", constructionController.deleteConstructionItem);

router.get("/single-construction-item/:id", constructionController.getSingleConstructionItem);

router.put("/edit-construction-items/:id", contsructionCotroller.editConstructionItem);

router.get("/construction-item-names", constructionController.getConstructionItemNames);

router.get('/construction-item-type/items', constructionController.getItemsByConstructionType);


module.exports = router