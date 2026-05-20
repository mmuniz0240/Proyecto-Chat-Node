import mongoose from 'mongoose';

var messageSchema = new mongoose.Schema({
    channelId:{type:Number, required:true},
    username:{type:String, required:true},
    message:{type:String, required:true},
    file:{type:String, required:false},
    Timestamp:{type:Date, required:true},
    Type:{type:String, required:true},
});

const Message = mongoose.model("Messages",messageSchema);

export default Message;