import { useEffect, useState } from "react";

function Body() {
   const [Profile, setProfile] = useState([]);
   const [numberofProfile, setnumberofProfile] = useState("");
   const [searchQuery, setSearchQuery] = useState(""); // State for search query
   const [searchResult, setSearchResult] = useState(null); // State for search result

   async function generateProfile(count) {
      try {
         const ran = Math.floor(1 + Math.random() * 10000);
         const response = await fetch(`https://api.github.com/users?since=${ran}&per_page=${count}`);
         
         if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`);
         }

         const data = await response.json();
         setProfile(data);
      } catch (error) {
         console.error("Failed to fetch profiles:", error);
         alert("An error occurred while fetching profiles. Please try again later.");
      }
   }

   async function searchProfileByName() {
      try {
         const response = await fetch(`https://api.github.com/users/${searchQuery}`);
         
         if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`);
         }

         const data = await response.json();
         setSearchResult(data); // Set the search result
      } catch (error) {
         console.error("Failed to fetch profile:", error);
         alert("No profile found with this username. Please try again.");
      }
   }

   useEffect(() => {
      generateProfile(10);
   }, []);

   return (
       <div className="but">
         {/* Input for number of profiles */}
         <input 
            type="text" 
            className="inpu , first_input" 
            placeholder="Enter number of profiles" 
            value={numberofProfile} 
            onChange={(e) => setnumberofProfile(e.target.value)}
         />
         <button onClick={() => generateProfile(Number(numberofProfile))}>Search Profiles</button>

         {/* Input for searching by username */}
         <input 
            type="text" 
            className="inpu" 
            placeholder="Search by username" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
         />
         <button onClick={searchProfileByName}>Search by Name</button>

         <div className="profiles">
            {/* Display search result if available */}
            {searchResult && (
               <div className="cards">
                  <img src={searchResult.avatar_url} alt="Avatar" />
                  <h2>{searchResult.login}</h2>
                  <a href={searchResult.html_url} target="_blank" rel="noopener noreferrer">Profile</a>
               </div>
            )}

            {/* Display profiles */}
            {Profile.map((value) => { 
               return (
                  <div key={value.id} className="cards">
                     <img src={value.avatar_url} alt="Avatar" />
                     <h2>{value.login}</h2>
                     <a href={value.html_url} target="_blank" rel="noopener noreferrer">Profile</a>
                  </div>
               );
            })}
         </div>
      </div>
   );
}

export default Body;

// Try catch functionality add karo
// UseCallBack function add karne ki koshish
// Search button: Name ke basis: User profile exist, display kara dena