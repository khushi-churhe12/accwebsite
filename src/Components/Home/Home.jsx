import CommanHead from '../CommanHeading/CommanHead';
import './Home.css'
const Home = () => {
   return (
      <div>
         {/* hero section start */}
         <div>

            <img className="heroimg" src="https://images.yourstory.com/cs/2/96eabe90392211eb93f18319e8c07a74/tedx-1683825480684.jpeg" alt="image 1" />

         </div>
         {/* hero section end */}
       <CommanHead name='Ted Talks'/>

         {/* card section start */}
         <div className=" cardssec flex">
            {/* card 1 start */}
            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
               <a href="#">
                  <img className=" cimg rounded-t-lg" src="https://content.wisestep.com/wp-content/uploads/2016/02/inspirational-ted-talks-leadership.jpg" alt='java img' />
               </a>
               <div className="p-5">
                  <a href="#">
                     <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Java High level Programming Language</h5>
                  </a>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Java is a high-level, general-purpose, memory-safe, object-oriented programming language. </p>
                  <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                     Contact us
                     <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
                     </svg>
                  </a>
               </div>
            </div>
            {/* card 1 start */}

            {/* card 2 start */}
            <div className=" cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
               <a href="#">
                  <img className=" cimg rounded-t-lg" src="https://tse2.mm.bing.net/th/id/OIP.eBnSJTFfIBedYR4lU_x16gHaGl?pid=Api&P=0&h=180" alt='react img' />
               </a>
               <div className="p-5">
                  <a href="#">
                     <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">REACT</h5>
                  </a>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">React is a JavaScript library for building user interfaces.React is used to build single-page applications.</p>
                  <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                     Contact us
                     <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
                     </svg>
                  </a>
               </div>
            </div>
            {/* card 2 end */}

            {/* card 3 start */}
            <div className=" cc max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
               <a href="#">
                  <img className=" cimg rounded-t-lg" src="https://tse4.mm.bing.net/th/id/OIP.nIvIrOYK4Jx3Sn5tMV-EwgHaGD?pid=Api&P=0&h=180" alt='fullstack img' />
               </a>
               <div className="p-5">
                  <a href="#">
                     <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Full Stack: React and Java Spring Boot - The Developer Guide</h5>
                  </a>
                  <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Full Stack web developers have the ability to design complete web applications and websites. </p>
                  <a href="#" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                     Contact us
                     <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
                     </svg>
                  </a>
               </div>
            </div>
            {/* card 3 end */}
         </div>
         {/* card section end */}

         {/* Information section start */}
         <div className='info'>
            <div>
             <center>  <h1 className='text-2xl font-bold text-red-600'>Java Fullstack Develpment</h1> </center>
            </div><br /><br />
            <div>
               <p>A Java Full Stack Developer is a professional proficient in developing all layers of an application:

                  Frontend Layer: Builds responsive and interactive interfaces.
                  Backend Layer: Handles business logic, authentication, and API services.
                  Database Layer: Manages data storage, retrieval, and integration.</p>
            </div>
         </div>
         {/* Information section end */}
      </div>
   )
}
export default Home;