import './About.css'
const About = () => {
    return (
        <div>
            <div className="about ">
                {/* image section */}
                <div className="img">
                    <img src="https://academichelp.net/wp-content/uploads/2023/06/gregwillen21_a_beautiful_graphic_of_a_developer_coding_artifici_52130a4b-94dd-4487-ac7b-c0ccabcbbdd2.png" alt="code img" />
                </div>
                {/* info section */}
                <div className="para">
                    <center><h1 className="text-2xl font-bold text-red-600">Know More...</h1></center>
                    <p>A software engineer usually is responsible for the same tasks as a developer plus broader responsibilities of software engineering including architecting and 
                     designing new features and applications, targeting new platforms,managing the software development lifecycle (design, implementation, testing, and deployment), 
                     leading a team of programmers, communicating with customers, managers and other engineers, considering system stability and quality, and exploring software development methodologies.
                     Coding is the process of designing and building executable computer programs to accomplish a specific task or solve a problem. It involves writing sets of instructions in a programming language that a computer can understand and execute
                     </p>
                </div>
            </div>
        </div>
    )
}
export default About;