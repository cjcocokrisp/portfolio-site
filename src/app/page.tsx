'use client'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { useEffect, useState } from "react";
import { sourceCodePro } from "./ui/fonts";
import { sourceSans } from "./ui/fonts";
import Image from "next/image";
import NavBar from "@/components/NavBar";
import Experience from "@/components/Experience";
import { loadWorkData, loadProjectData } from "./actions";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import projectData from "./data/projectData";
import workData from "./data/workData";

export default function Home() {
    // const [workData, setWorkData] = useState(null);
    // const [projectData, setProjectData] = useState(null);
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
        // loadWorkData().then((res) => { 
        //     setWorkData(res);
        //     setLoading(false);
        // });
        // loadProjectData().then((res) => {
        //     setProjectData(res);
        //     setLoading(false);
        // });
        
    }, [isLoading])
    
    if (isLoading) return <p style={{height: "100vh"}}></p>;
    
    return (
        <main>
            <div id="about"/>
            <NavBar alt={false} dynamic={true}/>
            <div className="hero container">
                <div className="hero-info left">
                    <a href="https://www.github.com/cjcocokrisp">
                        <FontAwesomeIcon icon={faGithub} className="hero-icon" />
                    </a>
                    <a href="https://www.linkedin.com/in/christopher-coco-jr/">
                        <FontAwesomeIcon icon={faLinkedin} className="hero-icon" />
                    </a>
                    <div className="hero-line"></div>
                </div>
                <div className="hero-text" style={{alignSelf: "center"}}>
                    <p className={`${sourceCodePro.className} hero-text-name`}>Removing</p>
                    <p className={`${sourceCodePro.className} hero-text-title`}>Removing</p>
                    <p className={`${sourceSans.className} hero-text-info`}>Removing</p>
                </div>
                <div className="hero-info right">
                    <p className={`${sourceCodePro.className} hero-email`}>chriscoco1205@gmail.com</p>
                    <div className="hero-line"></div>
                </div>
            </div>
            <Footer/>
        </main>
    );
}
