// Skills Section Logo's
import mysqlLogo from './assets/tech_logo/mysql.png';
import pythonLogo from './assets/tech_logo/python.png';
import githubLogo from './assets/tech_logo/github.png';
import excelLogo from './assets/tech_logo/Excal.png';
import sheetsLogo from './assets/tech_logo/google-sheets.png';
import bigqueryLogo from './assets/tech_logo/google-bigquery.png';
import tableauLogo from './assets/tech_logo/tableau.png';
import powerbiLogo from './assets/tech_logo/power-bi.png';
import lookerLogo from './assets/tech_logo/google-looker.png';
import azureLogo from './assets/tech_logo/azure.png';
import awsLogo from './assets/tech_logo/aws.png';
import rLogo from './assets/tech_logo/r.png';


// Education Section Logo's
import dtulogo from './assets/education_logo/DTU.png'
import gpslogo from './assets/education_logo/GPS.png'
import certificate from './assets/education_logo/DATA ANALYST.png'

// 1. IMPORT THE FULL-SIZE CERTIFICATE IMAGE HERE
import fullCertificateImage from './assets/education_logo/Full_Certificate_Data_Analyst.png';


// Project Section Logo's
// ... (all your project logos remain the same) ...
import wcryptoLogo from './assets/work_logo/bitcoin.jpeg';
import wmysqlLogo from './assets/work_logo/sql.jpeg';
import wexcelbikeLogo from './assets/work_logo/bike_sales_dashboard.png';
import wpowerbiLogo from './assets/work_logo/pow.png';;
import wamazonLogo from './assets/work_logo/amazon.jpeg';
import wpizzaLogo from './assets/work_logo/pizza_sales.png';
import wTabLogo from './assets/work_logo/tab_new.png';
import airlinesFarePredictionLogo from './assets/work_logo/Airlines_Fare_Prediction.jpeg'
import customerChurnPredictionLogo from './assets/work_logo/Customer_Chum_Prediction.jpeg'
import heartFailurePredictionLogo from './assets/work_logo/Heart_Failure_Prediction.jpeg'
import rainfallPredictionLogo from './assets/work_logo/Rainfall_Prediction.jpeg'
import spamMessagesClassifierLogo from './assets/work_logo/Spam_Messages_Classifier.jpeg'




export const SkillsInfo = [
  // ... (your SkillsInfo data remains the same)
  {
    title: 'Programming Languages',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'R', logo: rLogo },
    ],
  },
  {
    title: 'Data Analytics Tools',
    skills: [
      { name: 'Microsoft Excel', logo: excelLogo },
      { name: 'Google Sheets', logo: sheetsLogo },
      { name: 'Google BigQuery', logo: bigqueryLogo },
    ],
  },
  {
    title: 'Data Visualization Tools',
    skills: [
      { name: 'Tableau', logo: tableauLogo },
      { name: 'Power BI', logo: powerbiLogo },
      { name: 'Looker Studio', logo: lookerLogo },
    ],
  },
  {
    title: 'Other Related Tools Used',
    skills: [
      { name: 'GitHub', logo: githubLogo },
      { name: 'Azure', logo: azureLogo },
      { name: 'Amazon Web Services', logo: awsLogo },
    ],
  },
];


export const education = [
    {
        id: 0,
        img: certificate,
        school: "ALEXANDER FREBERG",
        date: "June 2025 - August 2025",
        desc: "This certificate represents the successful completion of an intensive, hands-on program focused on core data analytics competencies.",
        degree: "Data Analytics Bootcamp Certification",
        // 2. ADD THIS LINE TO LINK THE FULL CERTIFICATE
        certificateLink: fullCertificateImage, 
    },
    {
        id: 1,
        img: dtulogo,
        school: "Delhi Technological Unitversity",
        date: "Sept 2023 - Present",
        grade: "8.1 CGPA",
        desc: "I am currently enrolled in the Bachelor of Technology program at Delhi Technological University.",
        degree: "Bachelor of Technology",
    },
    {
        id: 2,
        img: gpslogo,
        school: "Goodley Public School , Delhi",
        date: "Apr 2021 - March 2022",
        grade: "86.4%",
        desc: "I completed my class 12 education from , under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
        degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
        id: 3,
        img: gpslogo,
        school: "Goodley Public School , Delhi",
        date: "Apr 2019 - March 2020",
        grade: "83.4%",
        desc: "I completed my class 10 education from Goodley Public School , Delhi, under the CBSE board, where I studied Science with Computer.",
        degree: "CBSE(X), Science with Computer Application",
    },
];
 
export const projects = [
  // ... (your projects data remains the same)
    {
      id: 0,
      title: "Data Cleaning and Data Exploration in SQL",
      description:
        "This project focuses on a robust data analysis workflow within SQL Server. It involved Exploratory Data Analysis (EDA) of a Covid-19 dataset, where I analyzed and summarized the data to uncover trends and patterns. I also performed Data Cleaning to handle missing values and refine the dataset, preparing it for further analysis.",
      image: wmysqlLogo,
      tags: ["SQL Server", "SQL", "Data Cleaning", "Data Analysis", "EDA", "Exploratory Data Analysis", "Data Manipulation", "Data Preparation", "COVID-19 Analysis"],
      github: "https://github.com/NavneetSingh-18/MYSQL/blob/main/Portfolio%20Project%20-Data%20Cleaning%20and%20EDA.sql",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "Pizza Sales Analysis Dashboard",
      description:
        "This project focused on an end-to-end data analysis workflow to transform raw pizza sales data into actionable business insights. I utilized SQL for the crucial initial steps of data cleaning, manipulation, and aggregation to prepare the dataset. Following this, I leveraged Microsoft Excel to build a dynamic and interactive dashboard that visualizes key performance indicators (KPIs) and trends. The final dashboard provides a clear overview of total revenue, orders, and sales trends, helping to identify top-performing pizzas, categories, and sales patterns.",
      image: wpizzaLogo,
      tags: ["SQL", "Microsoft Excel", "Data Cleaning", "Data Analysis", "Data Visualization", "Dashboarding", "Business Intelligence", "Sales Analysis", "KPIs"],
      github: "https://github.com/NavneetSingh-18/EXCEL/blob/main/Excel%20Project.xlsx",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 2,
      title: "Excel Project: From Basics to Advanced",
      description:
        "A step-by-step Excel project covering pivot tables, formulas, XLOOKUP, formatting, charts, and data cleaning to build strong spreadsheet skills.",
      image: wexcelbikeLogo,
      tags: ["Microsoft Excel", "Data Analysis", "Data Cleaning", "Formulas", "PivotTables", "XLOOKUP", "VLOOKUP", "Data Visualization"],
      github: "https://github.com/NavneetSingh-18/EXCEL/blob/main/Excel%20Project.xlsx",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 3,
      title: "Tableau Project: Airbnb Data Visualization",
      description:
        "A complete Tableau project visualizing Airbnb data through dashboards, calculated fields, joins, and bins to enhance data story telling and analytical skills.",
      image: wTabLogo,
      tags: ["Tableau", "Data Visualization", "Dashboarding", "Data Storytelling", "Calculated Fields", "Data Joins", "Airbnb"],
      github: "https://github.com/NavneetSingh-18/TABLEAU/blob/main/Project%20AIRBNB.twb",
      webapp: "https://www.npmjs.com/package/cmtk-email-validator",
    },
    {
      id: 4,
      title: "Power BI Project: Advanced Data Insights",
      description:
        "An end-to-end Power BI project covering visuals, queries, relationships, DAX, drill-down, formatting, and advanced dashboards for impactful data analysis.",
      image: wpowerbiLogo,
      tags: ["Power BI", "Data Analysis", "Dashboarding", "DAX", "Power Query", "Data Modeling", "Data Visualization", "ETL"],
      github: "https://github.com/NavneetSingh-18/POWER-BI/blob/main/Final%20Project.pbix",
      webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
    },
    {
      id: 5,
      title: "Amazon Price Tracker Automation Using Web Scraping",
      description:
        "A Python-based project using BeautifulSoup and requests to scrape Amazon product prices, store data in CSV, and send alert emails.",
      image: wamazonLogo,
      tags: ["Python", "Web Scraping", "Automation", "BeautifulSoup", "Requests", "CSV", "Email Automation"],
      github: "https://github.com/NavneetSingh-18/PANDAS/blob/main/Amazon%20Web%20Scraper%20Project.ipynb",
      webapp: "https://webversedigital.com/",
    },
    {
      id: 6,
      title: "Automated API Data Extraction and Appending Project",
      description:
        "A Python project automating API data extraction, appending responses to datasets, and handling additional transformation tasks for streamlined data workflows.",
      image: wcryptoLogo,
      tags: ["Python", "API", "Data Extraction", "Automation", "Data Engineering", "Data Transformation"],
      github: "https://github.com/NavneetSingh-18/PANDAS/blob/main/Automate%20API%20Extraction%20%2B%20Appending%20Data%20%2B%20Extra%20--%20Project.ipynb",
      webapp: "https://codingmasterweb.in/",
    },
    {
    id: 7,
    title: "Airlines Fare Prediction",
    description:
      "A machine learning project designed to predict airline ticket fares, leveraging historical flight data and various features to forecast optimal pricing.",
    image: airlinesFarePredictionLogo,
    tags: ["Machine Learning", "Prediction", "Regression", "Python", "Data Analysis", "Airlines", "Fare Prediction"],
    github: "https://github.com/NavneetSingh-18/MACHINE-LEARNING/tree/main/ML_Projects/Airlines_Fare_Prediction", 
    webapp: null,
  },
  {
    id: 8,
    title: "Customer Churn Prediction",
    description:
      "A project focused on building a predictive model to identify customers at high risk of churning, enabling proactive retention strategies.",
    image: customerChurnPredictionLogo,
    tags: ["Machine Learning", "Prediction", "Classification", "Customer Churn", "Python", "Business Intelligence"],
    github: "https://github.com/NavneetSingh-18/MACHINE-LEARNING/tree/main/ML_Projects/Customer_Chum_Prediction",
    webapp: null,
  },
  {
    id: 9,
    title: "Heart Failure Prediction",
    description:
      "A machine learning model developed to predict the likelihood of heart failure based on clinical and patient demographic data.",
    image: heartFailurePredictionLogo,
    tags: ["Machine Learning", "Prediction", "Classification", "Healthcare", "Medical Data", "Python"],
    github: "https://github.com/NavneetSingh-18/MACHINE-LEARNING/tree/main/ML_Projects/Heart_Failure_Prediction", 
    webapp: null, 
  },
  {
    id: 10,
    title: "Rainfall Prediction",
    description:
      "A data science project to forecast rainfall patterns using historical weather data, useful for agriculture, water management, and disaster preparedness.",
    image: rainfallPredictionLogo,
    tags: ["Machine Learning", "Prediction", "Time Series", "Weather Forecasting", "Python", "Data Analysis"],
    github: "https://github.com/NavneetSingh-18/MACHINE-LEARNING/tree/main/ML_Projects/Rainfall_Prediction",
    webapp: null, 
  },
  {
    id: 11,
    title: "Spam Messages Classifier",
    description:
      "A natural language processing (NLP) project to classify text messages as spam or legitimate, improving digital communication security.",
    image: spamMessagesClassifierLogo,
    tags: ["Machine Learning", "Classification", "NLP", "Text Processing", "Spam Detection", "Python"],
    github: "https://github.com/NavneetSingh-18/MACHINE-LEARNING/tree/main/ML_Projects/Spam_Messages_Classifier",
    webapp: null,
  },
  ];