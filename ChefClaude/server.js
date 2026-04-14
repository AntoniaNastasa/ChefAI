import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import OpenAI from "openai";

const OpenAI=require("openai")
const cors=require("cors")
const express=require("express")


const app = express()
const PORT=3001

app.use(cors())

app.get("/recipeStream",(req,res)=>{
    const ingredients = req.query.ingredients

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    const sendEvent = (chunk)=>{

    }


})

async function fetchOpenAICompletionsStream(message,callback){
    
}

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})


















/*
app.use(express.json());

const HF_TOKEN = process.env.VITE_HF_ACCESS_TOKEN;
console.log(HF_TOKEN)

app.post("/api/recipe", async (req, res) => {
  try {
    const payload = {
      inputs: req.body.prompt,
      parameters: {
        max_new_tokens: 500,
        temperature: 0.7
      }
    };

    const hfRes = await fetch(
      "https://router.huggingface.co/v1/models/HuggingFaceH4/zephyr-7b-alpha",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${HF_TOKEN}`
        },
        body: JSON.stringify(payload)
      }
    );

    const data = await hfRes.json();

    if (data.error) {
      // Forward HF error to frontend
      return res.status(500).json({ error: data.error });
    }

    // The router returns { generated_text: "..." }
    res.json({ generated_text: data.generated_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3001, () => console.log("Server ON: 3001"));
*/