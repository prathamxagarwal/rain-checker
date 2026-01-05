import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app=express();
const port=3000;

const API_KEY= process.env.OPENWEATHER_API_KEY;

app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");

app.get("/",(req,res)=>{
    res.render("index");
});

app.post("/check",async(req,res)=>{
    const city=req.body.city;

    try{
        const response = await axios.get(
            "https://api.openweathermap.org/data/2.5/forecast",
            {
                params:{
                    q: city,
                    appid: API_KEY,
                    units: "metric",
                },
            }
        );
        const forecasts = response.data.list;

        const tomorrow=new Date();
        tomorrow.setDate(tomorrow.getDate()+1);
        const tomorrowDate = tomorrow.toISOString().split("T")[0];

        let willRain = false;

      
        forecasts.forEach(item => {
            if( item.dt_txt.startsWith(tomorrowDate)){
                const condition = item.weather[0].main.toLowerCase();

                if(condition.includes("rain")){
                    willRain=true;
                }
            }
        });

        res.render("result",{ city, willRain});
        

    } catch(error){
        console.error(error.response?.data || error.message);
        res.render("result",{city, willRain: null});

    }

});

app.listen(port,()=>{
    console.log(`Server running at ${port}`);
});