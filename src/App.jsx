import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 85,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "Data Scientist",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: 78,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    payPerHour: 65,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Mid Level",
    payPerHour: 55,
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 90,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "AI Research Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    payPerHour: 40,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "5 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 95,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "3 days ago",
    post: "Prompt Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: 100,
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "2 weeks ago",
    post: "Deep Learning Researcher",
    tag1: "Full-time",
    tag2: "Senior Level",
    payPerHour: 110,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/57/32/f5/5732f571818a3b463206380dcd086327.jpg",
    companyName: "Adobe",
    datePosted: "1 week ago",
    post: "Product Manager",
    tag1: "Full-time",
    tag2: "Mid Level",
    payPerHour: 70,
    location: "Noida, India"
  }
];

  return (
    <div className='parent'>
      {jobOpenings.map(function(ele, idx){
        return <div key={idx}>
          <Card brandLogo = {ele.brandLogo} company = {ele.companyName} pay = {ele.payPerHour} date = {ele.datePosted} post = {ele.post} region = {ele.location} tag1 = {ele.tag1} tag2 = {ele.tag2}/>
        </div>
      })}
    </div>
  )
}

export default App
