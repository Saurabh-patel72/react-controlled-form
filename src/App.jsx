
import { useState } from "react";
import "./App.css";

function App() {

  const[formData, setFormData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    country:"INDIA",
    streetAddress:"",
    city:"",
    state:"",
    postalCode:"",
    comments:false,
    candidate:false,
    offers: false,
    pushNotification:""
  })

  function changeHandler(event) {
    // Event se value lena Ye destructuring hai. 

    const {name,value,checked, type} = event.target;
    setFormData((prev) => ({...prev, [name]:type === "checkbox" ? checked : value}));
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("finally printing the value of form data");
    console.log(formData);
  }

  return (
    <div className="flex flex-col items-center mt-2">
      <form onSubmit={submitHandler}>
       <label htmlFor="firstName">First name</label><br />
        <input type="text" placeholder="Saurabh" 
        name="firstName"
        id="firstName"
        value={formData.firstName}
        onChange={changeHandler}
        className="outline"
         />

        <br />
        <label htmlFor="lastName">Last name</label><br />
        <input type="text" placeholder="Patel" 
        name="lastName"
        id="lastName"
        value={formData.lastName}
        onChange={changeHandler}
        className="outline"
         />
        <br />

        <label htmlFor="email">Email</label><br />
        <input type="email" placeholder="sp123@gmail.com" 
        name="email"
        id="email"
        value={formData.email}
        onChange={changeHandler}
        className="outline"
         />

        <br />
         <label htmlFor="country">Country</label><br />
        <select name="country" id="country" value={formData.country} 
         className="outline"
         onChange={changeHandler}>
          <option value="India">INDIA</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Germany">Germany</option>
            <option value="France">France</option>
            <option value="Italy">Italy</option>
            <option value="Spain">Spain</option>
            <option value="Japan">Japan</option>
            <option value="China">China</option>
            <option value="Russia">Russia</option>
            <option value="Brazil">Brazil</option>
            <option value="Mexico">Mexico</option>
            <option value="South Korea">South Korea</option>
            <option value="Singapore">Singapore</option>
            <option value="Malaysia">Malaysia</option>
            <option value="Thailand">Thailand</option>
            <option value="Indonesia">Indonesia</option>
            <option value="Vietnam">Vietnam</option>
            <option value="Nepal">Nepal</option>
            <option value="Bhutan">Bhutan</option>
            <option value="Bangladesh">Bangladesh</option>
            <option value="Pakistan">Pakistan</option>
            <option value="Sri Lanka">Sri Lanka</option>
            <option value="Afghanistan">Afghanistan</option>
            <option value="United Arab Emirates">United Arab Emirates</option>
            <option value="Saudi Arabia">Saudi Arabia</option>
            <option value="Qatar">Qatar</option>
            <option value="Oman">Oman</option>
            <option value="Kuwait">Kuwait</option>
            <option value="Turkey">Turkey</option>
            <option value="South Africa">South Africa</option>
            <option value="Nigeria">Nigeria</option>
            <option value="Egypt">Egypt</option>
            <option value="Kenya">Kenya</option>
            <option value="New Zealand">New Zealand</option>

        </select>


        <br />
        <label htmlFor="streetAddress">Street Address</label><br />
        <input type="text" placeholder="B-26c" 
        name="streetAddress"
        id="streetAddress"
        value={formData.streetAddress}
        onChange={changeHandler}
        className="outline"
         />
        <br />

      <label htmlFor="city">City </label><br />
        <input type="text" placeholder="lacknow" 
        name="city"
        id="city"
        value={formData.city}
        onChange={changeHandler}
        className="outline"
         />
        <br />
    

      <label htmlFor="state">State </label><br />
        <input type="text" placeholder="uttar pradesh" 
        name="state"
        id="state"
        value={formData.state}
        onChange={changeHandler}
        className="outline"
         />
        <br />
     <label htmlFor="postalCode">Postal Code</label>
<br />

<input
  type="text"
  placeholder="226001"
  name="postalCode"
  id="postalCode"
  value={formData.postalCode}
  onChange={changeHandler}
  className="outline"
/>
        <br />
<fieldset>
<legend>By Email</legend>

<div className="flex">
  <input
    type="checkbox"
    id="comments"
    name="comments"
    checked={formData.comments}
    onChange={changeHandler}
  />

  <div>
    <label htmlFor="comments">Comments</label>
    <p>Get notified when someone posts a comment on your posting.</p>
  </div>
</div>


<div className="flex">
  <input
    type="checkbox"
    id="candidate"
    name="candidate"
    checked={formData.candidate}
    onChange={changeHandler}
  />

  <div>
    <label htmlFor="candidate">Candidate</label>
    <p>Get notified when a candidate applies for a job.</p>
  </div>
</div>


<div className="flex">
  <input
    type="checkbox"
    id="offers"
    name="offers"
    checked={formData.offers}
    onChange={changeHandler}
  />

  <div>
    <label htmlFor="offers">Offers</label>
    <p>Get notified when a candidates accepts or rejects an offer.</p>
  </div>
</div>

</fieldset>


<fieldset>
  <legend>Push Notifications</legend>
  <p>These are delivered via SMS to your mobile phone.</p>

  <input type="radio"
  id="pushEverything"
  name="pushNotification"
  value="Everything"
  checked={formData.pushNotification === "Everything"}
  onChange={changeHandler}
   />
  <label htmlFor="pushEverything">Everything</label>

  <br />
  <input type="radio"
  id="pushEmail"
  name="pushNotification"
  value="Same as email"
  checked={formData.pushNotification === "Same as email"}
  onChange={changeHandler}
   />
  <label htmlFor="pushEmail">Same as email</label>

<br />
  <input type="radio"
  id="pushNothing"
  name="pushNotification"
  value="No push Notification"
  checked={formData.pushNotification === "No push Notification"}
  onChange={changeHandler}
   />
  <label htmlFor="pushNothing">No push Notification</label>

</fieldset>


<button>Save</button>
        
</form>
</div>
  )
}

export default App
