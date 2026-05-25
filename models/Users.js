import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  username: {
    type: String,
    unique: true,
    required: true
  },
  teaStallName: {
    type: String,
    required: true
},
favoriteTea: {
    type: String,
    required: true
},
upiId: {
    type: String,
    required: true
},

});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;