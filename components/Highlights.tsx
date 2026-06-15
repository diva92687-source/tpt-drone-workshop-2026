export default function Highlights() {
  const topics = [
  "Drone Fundamentals and Architecture",
  "Drone Components and Functions",
  "Flight Controllers and ESC",
  "Motors and Propulsion Systems",
  "Sensors and Navigation",
  "Programming and Coding Basics",
  "Flight Simulation Training",
  "Mapping and Data Collection",
  "Safety Guidelines and Regulations",
  "Mini Project and Demo Flight",
];
  const careers = [
  "Drone Pilot",
  "Drone Programmer",
  "Drone Service Engineer",
  "Agricultural Drone Specialist",
  "Survey and Mapping Analyst",
  "Defence Drone Operator",
  "Drone Business Entrepreneur",
  "R&D and Innovation Engineer",
  "GIS and Data Analyst",
  "Drone Technology Consultant",
];

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">

        <h2 className="section-title mb-12">
          Workshop Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="card">
            <h3 className="text-2xl font-bold text-orange-500 mb-5">
              Topics Covered
            </h3>

            <ul className="space-y-3">
              {topics.map((topic) => (
                <li key={topic}> ✏️{topic}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="text-2xl font-bold text-sky-500 mb-5">
              Career Opportunities
            </h3>

            <ul className="space-y-3">
              {careers.map((career) => (
                <li key={career}> {career}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="text-2xl font-bold text-red-500 mb-5">
              Why Join?
            </h3>

            <ul className="space-y-3">
             <li>100% Hands-On Practical Training</li>
<li>Live Demonstrations and Real Flights</li>
<li>Industry Relevant Skills</li>
<li>Experienced Trainers</li>
<li>Certificate of Participation</li>
<li>Placement and Career Guidance</li>
<li>Networking Opportunities</li>
<li>Exposure to Latest Technologies</li>
<li>Hands-On Projects</li>
<li>Future Ready Learning</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}