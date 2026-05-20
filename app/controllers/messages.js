import MessageModel from '../models/message.js';

export async function getMessages(req, res) {
    try {
        const messages = await MessageModel.find({ "channelId": req.query.channelId }).sort({ Timestamp: 1 }).lean();

        if (messages.length === 0) {
            var err = {"error" : 'No hay mensajes en ese canal'};
            res.jsonp(err);
            return;
        };

        res.jsonp(messages);
    } catch (error) {
        var err = {"error" : error};
        res.jsonp(err);
    }
}


export async function saveMessage(req, res) {
    try {
        const message = new MessageModel({
            channelId: req.body.channelId,
            username: req.body.username,
            message: req.body.message,
            Timestamp: req.body.Timestamp,
            Type: req.body.Type
        });

        const saved = await message.save();

        const out = {
            channelId: saved.channelId,
            username: saved.username,
            message: saved.message,
            Timestamp: saved.Timestamp,
            Type: saved.Type
        };

        res.jsonp(out);
    } catch (error) {
        var err = {"error" : error};
        res.jsonp(err);
    }
}

export default {
    renderChatPage(req, res) {
        res.render('chat');
    }
}