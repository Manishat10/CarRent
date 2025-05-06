import {mongoose} from 'mongoose';
const {Schema} = mongoose;

const users=new Schema({
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:true,
        trim:true,
        lowercase:true,
        validate:[
            {
                validator:function(v){
                    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
                },
                message:'Please enter a valid email address'
            }
        ]
    },
    firstName:{
        type:String,
        required:[true,'First name is required'],
        trim:true
    },
    lastName:{
        type:String,
        required:[true,'Last name is required'],
        trim:true
    },
    phoneNumber:{
        type:String,
        trim:true
    },
    country:{
        type:String,
        trim:true
    },
    city:{
        type:String,
        trim:true
    },
    street:{
        type:String,
        trim:true
    },
    postalCode:{
        type:String,
        trim:true
    },
    imageURL:{
        type:String
    },
    role:{
        type:String,
        enum:['Client','Admin','Support','Visitor'],
        default:'Visitor'
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
});

users.pre('save',function(next){
    this.updatedAt=Date.now();
    next();
});

const User=mongoose.model('User',users);
export default User;