const mongoose =  require("mongoose")
mongoose.connect("mongodb+srv://syedanas19072002:wg8yacYBZUBoikbS@cluster2.cizzaum.mongodb.net/?retryWrites=true&w=majority&appName=Cluster2").then(()=>{
console.log("you are going correctly")
}).catch(()=>{
    console.log("something something haha delete it ")
})
module.exports = mongoose

