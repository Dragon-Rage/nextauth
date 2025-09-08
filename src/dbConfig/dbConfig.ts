import mongoose from "mongoose";

export async function connect(){
  try {
    mongoose.connect(process.env.MONGO_URI!, {
      tls: true,
      ssl: true,
      tlsAllowInvalidHostnames: true,
      tlsAllowInvalidCertificates: true
    })
    const connection = mongoose.connection

    connection.on('connected',()=>{
      console.log('MongoDB connected');
    })

    connection.on('error',(err)=>{
      console.log('MongoDB connection error:'+ err);
      process.exit();
    })
  } catch (error) {
    console.log('Smething went wrong in connecting to db');
    console.log(error);
  }
} 