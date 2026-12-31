// import React from 'react'
// import { contact, section5Title, social } from '../../profile'

// const Contact = () => {
    
//     return (
//         <div className="parallax">
//                 <div data-aos="zoom-in-up" data-aos-once="true" className="git-form">
//                     <>
//                 <div className="git-head-div text-center mx-auto">
//                         <h1 id="Contact" className="git-head">{section5Title}</h1>
//                 </div>
//                 </>
//                 <div className="container">
//             <div className="git-cont row">
//                 <div className="col-12 col-sm-6 half">
//                     <form   action={contact.contactUrl ? contact.contactUrl : "https://formspree.io"} method={contact.contactUrl ? "POST" : "GET"}>
//                         <input type="text" id="fname" name="firstname" placeholder="Your name" required></input>
//                         <input type="mail" id="mailid" name="Email" placeholder="Email Address" required></input>
//                         <input type="text" id="sub" name="Subject" placeholder="Subject" required></input>
//                         <textarea id="msg" name="message" placeholder="Message" required></textarea>
//                         <button className='send' style={{cursor: 'pointer', marginTop:"0px", padding:'10px', marginBottom:'50px'}} type="submit">Send Message</button>
//                     </form>
//                 </div>
//                 <div className="col-12 col-sm-6 half">
//                     <p className="lead">
//                         {contact.pitch}        
//                     </p>
                   
//                     <div className='info'><strong>Mobile No:</strong> +91 8373043127</div>
//                     <div className='info'><strong>Mail id:</strong> swarnakarsweta@gmail.com</div>
//                 <div className="d-flex justify-content-center align-items-center flex-column">
//                 <div  className='social'>
//                     {social.linkedin && <a title="Visit Linkedin profile" rel="noopener noreferrer" target="_blank"  href={social.linkedin}><i className="fab fa-linkedin"></i></a>}
//                     {social.facebook && <a title="Visit Facebok profile" rel="noopener noreferrer" target="_blank" href={social.facebook}><i className="fab fa-facebook"></i></a>}
//                     {social.twitter && <a title="Visit Twitter profile" rel="noopener noreferrer" target="_blank" href={social.twitter}><i className="fab fa-twitter"></i></a>}
//                     {social.instagram && <a title="Visit Instagram profile" rel="noopener noreferrer" target="_blank" href={social.instagram}><i className="fab fa-instagram"></i></a>}
//                     {social.github && <a title="Visit Github profile" rel="noopener noreferrer" target="_blank" href={social.github}><i className="fab fa-github"></i></a>}<br/>
//                 </div>
//                 <div>
//                     {social.resume && <a title="Download Resume" target="_blank" href={social.resume} download><i className="fas fa-download " ></i></a>}
//                 </div>
//                 </div>
//                 </div>
//             </div>
//             </div>
//         </div>
//             <p id="not-dark" className="Copy">2022 © Developed by <strong>Sweta Swarnakar</strong> and Designed by <strong>{contact.copyright}</strong>.</p>
//         </div>
//     )
    
// }

// export default Contact






import React from "react";
import { contact, section5Title, social } from "../../profile";

const Contact = () => {
  return (
    <div className="parallax" id="contact">
      <div data-aos="zoom-in-up" data-aos-once="true" className="git-form">
        <>
          <div className="git-head-div text-center mx-auto">
            <h1 id="Contact" className="git-head">
              {section5Title}
            </h1>
          </div>
        </>
        <div className="container">
          <div className="git-cont row">
            <div className="col-12 col-sm-6 half">
              <form
                action={
                  contact.contactUrl
                    ? contact.contactUrl
                    : "https://formspree.io"
                }
                method={contact.contactUrl ? "POST" : "GET"}
              >
                <input
                  type="text"
                  id="fname"
                  name="firstname"
                  placeholder="Your name"
                  required
                ></input>
                <input
                  type="mail"
                  id="mailid"
                  name="Email"
                  placeholder="Email Address"
                  required
                ></input>
                <input
                  type="text"
                  id="sub"
                  name="Subject"
                  placeholder="Subject"
                  required
                ></input>
                <textarea
                  id="msg"
                  name="message"
                  placeholder="Message"
                  required
                ></textarea>
                <button className="but" style={{ cursor: "pointer" }} type="submit">
                  Send Message
                </button>
              </form>
            </div>
            <div className="col-12 col-sm-6 half">
              <p className="lead">{contact.pitch}</p>
              
              <div className="d-flex justify-content-center align-items-center flex-column">
                <div className="inline-block contactInfo">
                  {social.Gmail && (
                    <h6
                      className=".git-cont .fab"
                      title="Visit Facebok profile"
                      rel="noopener noreferrer"
                      target="_blank"
                      href={social.Gmail}
                    >
                      <i className="fab fa fa-envelope"></i>
                      Swarnakarsweta@gmail.com
                    </h6>
                  )}
                  {social.phone && (
                    <h6
                      className=".git-cont .fab"
                      title="Visit Facebok profile"
                      rel="noopener noreferrer"
                      target="_blank"
                      href={social.phone}
                    >
                      <i className="fab fa fa-phone"></i>+91 8373043127
                    </h6>
                  )}
                  {social.linkedin && (
                    <h6
                      title="Visit Linkedin profile"
                      rel="noopener noreferrer"
                    >
                      <a href={social.linkedin} target="_blank">
                        <i className="fab fa-linkedin"></i>
                      </a>
                      Sweta Swarnakar
                    </h6>
                  )}

                  {social.facebook && (
                    <h6
                      title="Visit Instagram profile"
                      rel="noopener noreferrer"
                    >
                      <a href={social.instagram} target="_blank">
                        <i className="fab fa-facebook"></i>
                      </a>
                      Sweta Swarnakar
                    </h6>
                  )}
                  {social.github && (
                    <h6 title="Visit Github profile" rel="noopener noreferrer">
                      <a href={social.github} target="_blank">
                        <i className="fab fa-github"></i>
                      </a>
                      Sweta Swarnakar
                    </h6>
                  )}
                  {social.resume && (
                    <a title="Download Resume" href={social.resume} download>
                      <i className="fas fa-download"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p id="not-dark" className="Copy">
        2022 © Copyright <strong>Sweta Swarnakar</strong>. All Rights
        Reserved
      </p>
    </div>
  );
};

export default Contact;

