import React from "react";
import './components/style.css';
import Cards from "./components/Cards";


const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      post: "Software Engineer",
      datePosted: "5 days ago",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 85,
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      post: "Frontend Developer",
      datePosted: "2 weeks ago",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 78,
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      post: "UI/UX Designer",
      datePosted: "10 weeks ago",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: 60,
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      post: "Cloud Solutions Architect",
      datePosted: "3 days ago",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 90,
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      post: "Data Engineer",
      datePosted: "1 week ago",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 88,
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      post: "Backend Developer",
      datePosted: "4 weeks ago",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 70,
      location: "Noida, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      post: "Machine Learning Engineer",
      datePosted: "2 days ago",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 82,
      location: "Austin, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/nvidia.com",
      companyName: "NVIDIA",
      post: "AI Research Scientist",
      datePosted: "6 days ago",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 95,
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://www.pngall.com/wp-content/uploads/13/IBM-Logo-PNG-Pic.png",
      companyName: "IBM",
      post: "Technical Support Engineer",
      datePosted: "3 weeks ago",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: 55,
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      post: "Research Engineer",
      datePosted: "1 day ago",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 100,
      location: "San Francisco, USA"
    }
  ];






  return (
  <div className="parent">
    {jobOpenings.map(function (elem, index) {
      return <div key={index}>
         <Cards 
        company={elem.companyName}
        post={elem.post}
        tag1={elem.tag1}
        tag2={elem.tag2} 
        pay={elem.pay} 
        location={elem.location} 
        datePosted={elem.datePosted}
        brandLogo={elem.brandLogo}
         />
         </div>
    })}

  </div>
  )
};

export default App;

