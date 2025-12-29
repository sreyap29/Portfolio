import sreyaImg from './assets/sreya.jpg'
import addonImg from './assets/addon_img.png'
import sahhimImg from './assets/sahhimlogo.png'
import foodlogoImg from './assets/food_logo.png'



const logotext = "Sreya Sundar p";
const meta = {
    title: "Sreya Sundar p",
    description: "I’m Sreya sundar p, Full-stack developer",
};

const introdata = {
    title: "I’m Sreya Sundar P",
    animated: {
        first: "I love coding",
        second: "I code cool websites",
        third: "I develop Web Applications",
    },
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at nisl euismod urna bibendum",
    your_img_url: sreyaImg,
};

const dataabout = {
    // title: "abit about my self",
    aboutme: "Highly skilled Full Stack Developer with over 3 years of experience crafting dynamic, responsive web applications using Python Django) and PHP Laravel). Proficient in developing clean, scalable code, optimizing web performance, and effectively managing databases.My expertise in RESTful APIs, responsive web design, and innovative problem-solving make me a valuable asset to any development team.",
};
const worktimeline = [{
        jobtitle: "Designer of week",
        where: "YAdfi",
        date: "2020",
    },
    {
        jobtitle: "Designer of week",
        where: "Jamalya",
        date: "2019",
    },
    {
        jobtitle: "Designer of week",
        where: "ALquds",
        date: "2019",
    },
];

const skills = [{
        name: "Python",
        value: 95,
    },
    {
        name: "Djano",
        value: 90,
    },
    {
        name: "Javascript",
        value: 89,
    },
    {
        name: "React",
        value: 70,
    },
    {
        name: "PHP",
        value: 85,
    },
    {
        name: "Laravel",
        value: 75,
    },
    {
        name: "MySQL",
        value: 88,
    },
    {
        name: "HTML",
        value: 90,
    },
    {
        name: "CSS",
        value: 80,
    },
    {
        name: "Bootstrap",
        value: 85,
    },
];

const services = [{
        title: "Web Application",
        description: "Web applications are dynamic, interactive software solutions that run in a web browser and provide real-time functionality to users. Unlike static websites, web applications allow users to perform actions such as logging in, submitting forms, managing data, and interacting with dashboards or systems.",
    },
    {
        title: "Websites",
        description: "The process of creating visually appealing and well-structured websites for individuals and businesses. It includes planning the layout, designing user interfaces, developing features, and optimizing the site for performance and SEO.",
    },
    {
        title: "Front-end Development",
        description: "Frontend development focuses on the visual and interactive part of a website that users see and interact with. It involves building responsive layouts, smooth animations, and intuitive user interfaces using modern technologies. A well-designed frontend ensures a seamless user experience across all devices and screen sizes.",
    },
    {
        title: "Back-end Development",
        description: "Backend development handles the server-side logic that powers a website or web application. It involves database management, APIs, authentication, and business logic implementation. A strong backend ensures data security, scalability, and smooth communication between the frontend and the server.",
    },
];

const dataportfolio = [
    {
        img: addonImg,
        // description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "www.addonedutech.com",
    },
    // {
    //     img: "https://picsum.photos/400/800/?grayscale",
    //     description: "The wisdom of life consists in the elimination of non-essentials.",
    //     link: "#",
    // },
    // {
    //     img: "https://picsum.photos/400/?grayscale",
    //     description: "The wisdom of life consists in the elimination of non-essentials.",
    //     link: "#",
    // },
    // {
    //     img: "https://picsum.photos/400/600/?grayscale",
    //     description: "The wisdom of life consists in the elimination of non-essentials.",
    //     link: "#",
    // },
    {
        img: "https://picsum.photos/400/300/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    // {
    //     img: "https://picsum.photos/400/700/?grayscale",
    //     description: "The wisdom of life consists in the elimination of non-essentials.",
    //     link: "#",
    // },

    {
        img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=690,fit=crop/m7VbZzbeZzfMg5bL/063a1142-mnlJo5LzXQfEEEJ7.jpg",
        description: "Premier contracting solutions for interiors and exteriors, delivering excellence in every project..",
        link: "https://destarwin.com/",
    },
    {
        img: "https://picsum.photos/400/300/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: sahhimImg,
        description: "Top-notch IT solutions backed by extensive expertise.",
        link: "https://www.sahhim.com/",
    },
    {
        img: "https://picsum.photos/400/550/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
    {
        img: foodlogoImg,
        description: "Keep your food packaging stock with My Food Service Malaysia.",
        link: "https://myfoodservicemalaysia.com/",
    },
    {
        img: "https://picsum.photos/400/700/?grayscale",
        description: "The wisdom of life consists in the elimination of non-essentials.",
        link: "#",
    },
];

const contactConfig = {
    YOUR_EMAIL: "sreyachakki29@gmail.com",
    YOUR_FONE: "+91 9072227462",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vehicula eu nunc et sollicitudin. Cras pulvinar, nisi at imperdiet pharetra. ",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
};
export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};