"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  const [datatype, setDatatype] = useState("Place");
  const [location, setLocation] = useState("");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const getWeather = async (e) => {
    e.preventDefault();

    try{
      const url = `http://api.weatherapi.com/v1/current.json?key=043c85c441ef41ec85c121608250911&q=${datatype == "Coordinates" ? (lat+','+lon) : location}&aqi=yes`;
      const response = await fetch(url);
      const result = await response.json();
      if (result.error) {
        setError(result.error);
        return;
      }
      setWeather(result);
    }catch(err) {
      setError(err);
    }
  }
  useEffect(() => {
    setWeather(null);

    return;
  }, [datatype])
  
  return (
    <div className="w-screen h-screen flex flex-col justify-between overflow-x-hidden">
      <div>
        <Navbar/>
        <div className="w-screen bg-emerald-800 flex justify-center items-center flex-col gap-4 p-4">
          <form onSubmit={getWeather} className="flex flex-col bg-cyan-700 w-7/10 items-center p-4 rounded-md gap-4">
            <div>
              <select id="datatype" name="datatype" className="bg-indigo-600 p-2 border-2 cursor-pointer"value={datatype} onChange={(e) => setDatatype(e.target.value)}>
                <option value="Place" className="text-black">Place</option>
                <option value="Coordinates" className="text-black">Coordinates</option>
              </select>
              <div>
              {datatype == "Place" ?
                <input
                type="text"
                value={location}
                placeholder="Enter your area"
                onChange={(e) => setLocation(e.target.value)}
                className="border-2 p-2"/>
                : 
                <div>
                  <input type="number" max={90} min={-90} value={lat} onChange={(e)=>setLat(e.target.value)}/>
                  <input type="number" max={90} min={-90} value={lon} onChange={(e)=>setLon(e.target.value)}/>
                </div>
              }
              </div>
            </div>
            <button type="submit" className="bg-lime-500 p-4 rounded-2xl w-2xs text-black font-bold text-xl cursor-pointer">Get weather</button>
          </form>
      </div>
        {weather && (
          <div>
            {(() => {
              const { name, localtime, lat, lon, country } = weather.location;
              const {temp_c, condition, wind_kph, wind_degree, wind_dir, feelslike_c, vis_km, uv, humidity} = weather.current;
              const {co, no2, o3, so2, pm2_5, pm10} = weather.current.air_quality;
              const time = localtime.split(" ")[1];
              return (
                <>
                  <p>City: {name}, {country}</p>
                  <p>Location Coordinates: {lat}, {lon}</p>
                  <p>Local Time: {time}</p>
                  <p>Temperature: {temp_c}℃</p>
                  <p>Condition: {condition.text}</p>
                  <p>Wind: {wind_kph}</p>
                  <p>Condition: {wind_degree} {wind_dir}</p>
                  <p>Feels Like: {feelslike_c}℃</p>
                  <p>Visibility: {vis_km} {(vis_km == 1) ? "km" : "kms"}</p>
                  <p>UV: {uv}</p>
                  <p>Humidity: {humidity}</p>
                  <h3>Air Quality</h3>
                  <p>CO: {co}</p>
                  <p>NO<sub>2</sub>: {no2}</p>
                  <p>O<sub>3</sub>: {o3}</p>
                  <p>SO<sub>2</sub>: {so2}</p>
                  <p>pm 2.5: {pm2_5}</p>
                  <p>pm 10: {pm10}</p>
                </>
              );
            })()}
          </div>
        )}
        {error && error.message}
      </div>
      <footer><Footer/></footer>
    </div>
  );
}