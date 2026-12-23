const projects=[
    [
        8,
        "Snowflake",
        "Airbnb Modern Data Stack",
        "data-engineering-notes-2026/tree/main/Module_14-Projects/airbnb-cloud-analytics-platform",
        "I joined booking, listing and host data to report booking value by host and city while keeping one row per booking.",
        "Amazon S3|Snowflake|dbt|SQL|Python",
        "S3 files|Snowflake staging|Bronze|Validation|Silver|Gold",
        "Snowflake loads booking, listing and host files from S3. dbt quarantines invalid rows, tracks changes with snapshots and builds a booking fact table and a wide reporting table.",
        "data-engineering-projects/tree/main/airbnb-cloud-analytics-v2",
        "Version 2"
    ],
    [
        50,
        "AWS",
        "Enterprise Procure-to-Pay (P2P) Lakehouse",
        "data-engineering-projects/tree/main/enterprise-p2p-aws-lakehouse",
        "I built a PostgreSQL procurement dataset and reconciled 86,872 rows. The lakehouse design connects purchase orders, receipts and invoices for three-way matching.",
        "PostgreSQL|AWS DMS|AWS Glue|PySpark|Apache Iceberg",
        "PostgreSQL|AWS DMS|Amazon S3|Glue and Iceberg|Athena",
        "In the AWS design, DMS captures PostgreSQL changes in S3. Glue merges them into Iceberg tables and compares orders, receipts and invoices to flag discrepancies for review in Athena.",
        "data-engineering-notes-2026/tree/main/Module_14-Projects/enterprise-p2p-aws-lakehouse/p2p-aws-learning",
        "AWS implementation"
    ],
    [
        9,
        "Databricks",
        "Flight Analytics Lakehouse Platform",
        "data-engineering-projects/tree/main/Databricks/flight-analytics-lakehouse-platform",
        "I turned four CSV feeds into booking-level data for airline, passenger, airport and route analysis. Corrections update booked value without increasing the booking count.",
        "Databricks|PySpark|Delta Lake|Lakeflow|dbt",
        "CSV feeds|Auto Loader|Bronze Delta|Silver AUTO CDC|Gold star schema",
        "Auto Loader ingests new files. Lakeflow quarantines invalid records and applies corrections with AUTO CDC. dbt joins bookings to flights, airports and passenger history for route and revenue analysis."
    ],
    [
        44,
        "AWS",
        "YouTube Trending Data Pipeline",
        "youtube-data-analysis-pipeline",
        "I collect trending videos across ten countries to compare regional patterns. A failed quality check stops publication and sends an alert.",
        "Lambda|AWS Glue|Step Functions|Athena",
        "YouTube API|Lambda|S3 Bronze|Glue Silver|Quality gate|Gold|Athena",
        "Lambda collects trending videos from ten countries. Glue standardizes the records, and Step Functions blocks publication if quality checks fail. Athena exposes daily trends, channel rankings and category view shares."
    ],
    [
        32,
        "Databricks",
        "ProductPulse AI",
        "productpulse-ai",
        "I built a retail assistant that pairs SQL metrics with evidence from synthetic reviews, support tickets and policy documents.",
        "Databricks|Lakebase|RAG|Streamlit",
        "Retail data|Delta tables|SQL metrics and vector retrieval|Assistant|Streamlit",
        "Databricks SQL calculates return rates and issue counts. The assistant pairs those metrics with relevant passages from Lakebase so users can trace each answer back to its evidence."
    ],
    [
        37,
        "Databricks",
        "Salesforce Renewal Risk Intelligence Platform",
        "salesforce-renewal-risk-dbx-pipeline",
        "I combined about 50,000 records from five Salesforce objects to help customer success teams identify accounts at risk before renewal.",
        "Salesforce|Lakeflow Connect|Lakeflow Designer|SQL",
        "Salesforce|Lakeflow Connect|Raw tables|Designer|Gold risk model|Serving tables",
        "Lakeflow Connect imports Salesforce changes. The pipeline combines renewal dates, support cases and usage trends into an account risk score, then ranks accounts for customer success follow-up."
    ],
    [
        40,
        "Databricks",
        "Uber Eats Marketplace Lakehouse",
        "uber-eats-marketplace-lakehouse",
        "I built a batch pipeline for 100,000 simulated marketplace records across five datasets. It keeps a history of dimension changes for delivery and order analysis.",
        "PySpark|Auto Loader|Delta Lake|Unity Catalog",
        "Source files|Bronze|Silver|Gold|Genie views",
        "Auto Loader ingests marketplace events. Spark SQL flags invalid rows and tracks changes to customers and merchants. Gold tables feed Genie views for order and delivery analysis."
    ]
];
const pipelineStories={
    "8": [
        "Which cities brought in the most booking value last month?",
        "The booking file contains the amount, the listing file contains the city, and the host file identifies who manages the property. Snowflake loads all three from Amazon S3. I use dbt to set aside invalid records and link each booking to its property and host.",
        "The report keeps one row per booking. Analysts can compare cities or hosts without counting a stay twice, even when a host’s details change."
    ],
    "50": [
        "What if a supplier bills for 100 units but the warehouse received only 90?",
        "I built a PostgreSQL dataset that tracks purchases from order to payment. In the AWS design, DMS copies new and changed records to Amazon S3. Glue then matches each invoice line with the purchase order and the warehouse receipt.",
        "Finance can use Athena to see the 10-unit difference and investigate whether a delivery is missing or the invoice needs correcting."
    ],
    "9": [
        "What happens when an airline corrects a booking amount?",
        "Databricks picks up new files for bookings, flights, airports and passengers. Lakeflow sets aside invalid records and uses the booking ID to apply corrections. If a fare changes from ₹5,000 to ₹4,500, the total falls by ₹500 and the booking count stays at one.",
        "dbt connects each booking to its flight and passenger details. Analysts can then compare routes by booking count and total fares."
    ],
    "44": [
        "Which video categories attract the most views in each country?",
        "On a schedule, AWS Lambda collects YouTube’s trending lists for ten countries. Glue puts the records into a common format. The pipeline checks for missing fields and outdated data before publishing. If a check fails, it stops the update and sends an alert.",
        "Analysts can use Athena to compare each category’s share of daily views and see which channels appear most often."
    ],
    "32": [
        "Why are customers returning a particular product more often?",
        "The assistant uses Databricks SQL to compare orders and returns over time. It then searches for relevant passages in customer reviews, support tickets and policy documents. For example, a rise in returns might coincide with repeated complaints about sizing.",
        "The answer pairs the return rate with source references. A product manager can read the complaints and decide whether to investigate the size guide."
    ],
    "37": [
        "Which customers should the team contact before their contracts expire?",
        "Lakeflow brings new and updated Salesforce records into Databricks. The pipeline groups them by account and checks renewal dates, product usage and unresolved support cases. An account moves up the list when renewal is close, usage drops and support issues remain open.",
        "The team gets a ranked list with the reasons behind each score, so it can prepare for the next customer call."
    ],
    "40": [
        "Which restaurants had the most late deliveries last week?",
        "Databricks picks up new marketplace files, and Spark checks the records before linking orders to delivery events. The pipeline keeps earlier versions of merchant details, so a restaurant that changes its name can still be identified as it appeared when an order was placed.",
        "Operations teams can compare late deliveries with total orders for each restaurant and decide where to investigate delays."
    ]
};
const gallery={
    "8": [
        [
            "Architecture",
            "airbnb-architecture.jpg",
            ""
        ],
        [
            "Source model",
            "airbnb-source-model.jpg",
            "Each host can manage multiple listings, and each listing can receive multiple bookings."
        ],
        [
            "Gold model",
            "airbnb-gold-model.jpg",
            "The proposed Gold model links booking facts to historical dimension records so reports can reflect changes over time."
        ]
    ],
    "50": [
        [
            "Architecture",
            "p2p-architecture.jpg",
            ""
        ],
        [
            "AI architecture",
            "p2p-ai-architecture.jpg",
            "The proposed Bedrock assistant translates procurement questions into SQL for analysis in Athena."
        ],
        [
            "Source model",
            "p2p-source-model.jpg",
            "The relational design connects 16 datasets across requisitions, purchase orders, receipts, supplier invoices and payments."
        ],
        [
            "Gold model",
            "p2p-gold-model.jpg",
            "Four proposed fact tables share seven dimensions for comparing procurement spend, deliveries, invoices and payments."
        ]
    ],
    "9": [
        [
            "Architecture",
            "flight-architecture.jpg",
            ""
        ],
        [
            "Data model",
            "flight-data-model.jpg",
            "Each fact row represents one booking. Flight, airport and passenger dimensions add route, location and historical passenger details."
        ]
    ],
    "44": [
        [
            "Architecture",
            "youtube-architecture.jpg",
            ""
        ]
    ],
    "32": [
        [
            "Architecture",
            "productpulse-architecture.jpg",
            ""
        ],
        [
            "Data model",
            "productpulse-data-model.jpg",
            "Daily product metrics track orders, returns and ratings. Issue metrics break down feedback and support tickets by product, date and issue tag."
        ]
    ],
    "37": [
        [
            "Architecture",
            "salesforce-architecture.jpg",
            ""
        ],
        [
            "Data model",
            "salesforce-data-model.jpg",
            "The account model brings together opportunities, support cases and product usage to explain renewal risk for each customer."
        ]
    ],
    "40": [
        [
            "Architecture",
            "uber-architecture.jpg",
            ""
        ],
        [
            "Data model",
            "uber-data-model.jpg",
            "Marketplace facts link to historical dimensions so analysts can compare order volumes and delivery performance as customers and merchants change."
        ]
    ]
};
const root='https://github.com/rohanhrk/';
const tags=list=>list.split('|').map(t=>'<span>'+t+'</span>').join('');
const imagePath=id=>gallery[id][0][1];
const switches=id=>gallery[id].map(([label],j)=>`<button data-index="${j}" aria-pressed="${j===0}">${label}</button>`).join('');
const filters=document.querySelector('#filters');
const work=document.querySelector('#work');
filters.innerHTML=['All',...new Set(projects.map(p=>p[1]))].map(t=>`<button aria-pressed="${t==='All'}">${t}</button>`).join('');
work.innerHTML=projects.map(([id,group,name,repo,intro,stack,flow,detail,extra,label])=>`
<article data-group="${group}">
<div class="project">
<div><div class="meta">${group}</div><h3>${name}</h3>
<p>${intro}</p><div class="tags">${tags(stack)}</div>
<div class="sources"><a href="${root+repo}" target="_blank" rel="noopener">View on GitHub</a>${extra?`<a href="${root+extra}" target="_blank" rel="noopener">${label}</a>`:''}</div></div>
<div class="visual">
<button class="thumb" aria-label="Enlarge diagram for ${name}"><img loading="lazy" src="${imagePath(id)}" alt="${name} architecture"></button>
<div class="switch" role="group" aria-label="${name} diagrams">${switches(id)}</div>
</div>
</div>
<details>
    <summary>How the pipeline works</summary>
    <p style="margin-top:16px"><strong>${pipelineStories[id][0]}</strong></p>
    <p style="margin-top:8px">${pipelineStories[id][1]}</p>
    <p style="margin-top:8px">${pipelineStories[id][2]}</p>
    <div class="flow">${tags(flow)}</div>
</details>
</article>`).join('');
filters.onclick=e=>{
    if(e.target.tagName!=='BUTTON')return;
    for(const b of filters.children)b.setAttribute('aria-pressed',b===e.target);
    for(const a of work.children)a.hidden=e.target.textContent!=='All'&&a.dataset.group!==e.target.textContent;
};
const modal=document.querySelector('dialog'),diagram=document.querySelector('#diagram'),zoom=document.querySelector('#zoom'),view=document.querySelector('#viewport');
function scaleImage(state){
    view.classList.toggle('large',state);
    zoom.textContent=state?'Fit diagram':'Zoom in';
    view.scrollTo(0,0);
}
let current;
const controls=modal.querySelector('.switch');
function selectDiagram(i,j){
    const [id,,name,,,,,detail]=projects[i];
    const [label,file,description]=gallery[id][j];
    const card=work.children[i];
    const image=card.querySelector('img');
    const caption=description||detail;
    image.src=file;
    image.alt=name+' · '+label+'. '+caption;
    card.dataset.selected=j;
    for(const group of [card.querySelector('.switch'),controls]){
        for(const button of group.children)button.setAttribute('aria-pressed',Number(button.dataset.index)===j);
    }
    diagram.src=file;
    diagram.alt=image.alt;
    document.querySelector('#diagram-title').textContent=name;
    document.querySelector('#caption').textContent=caption;
    scaleImage(false);
}
work.querySelectorAll('.visual').forEach((panel,i)=>{
    panel.onclick=event=>{
        const button=event.target.closest('button');
        if(!button)return;
        current=i;
        const id=projects[i][0];
        controls.innerHTML=switches(id);
        controls.hidden=gallery[id].length===1;
        selectDiagram(i,Number(button.dataset.index??work.children[i].dataset.selected??0));
        modal.showModal();
    };
});
controls.onclick=event=>{
    const button=event.target.closest('button');
    if(button)selectDiagram(current,Number(button.dataset.index));
};
zoom.onclick=diagram.onclick=()=>scaleImage(!view.classList.contains('large'));
document.querySelector('#close').onclick=()=>modal.close();
const skills={
    'Languages & processing':'Python|SQL|Jinja|Apache Spark|PySpark|YARN|NoSQL',
    'Data modeling & quality':'Data modeling|Dimensional modeling|SCD Type 2|Data warehousing|Data warehouse architecture|Medallion architecture|Data quality',
    'Pipelines & orchestration':'Pipeline design|ETL|ELT|Incremental data processing|dbt|Apache Airflow|Apache Kafka|AWS Step Functions|Amazon Kinesis',
    'Databricks & lakehouse':'Databricks|Azure Databricks|Delta Lake|Unity Catalog|Auto Loader|Lakeflow|Lakeflow Connect|Lakeflow Designer|Lakebase|Databricks Apps',
    'Cloud & warehouses':'AWS|Amazon S3|AWS Glue|Amazon EMR|AWS Lambda|Amazon RDS|Amazon Redshift|Amazon Athena|Snowflake',
    'Operations & access':'Amazon CloudWatch|AWS IAM|Amazon SNS|Amazon SQS|Docker|Git|GitHub|Bitbucket',
    'AI & data applications':'Streamlit|Retrieval-augmented generation (RAG)|Vector search|Model Context Protocol (MCP)'
};
document.querySelector('#tools').innerHTML=Object.entries(skills).map(([name,list])=>`<div class="row"><h3>${name}</h3><div class="tags">${tags(list)}</div></div>`).join('');
const links=document.querySelector('.links').cloneNode(true);
links.querySelector('a[href^="mailto:"]').lastChild.textContent='rohanhrk1999@gmail.com';
document.querySelector('#contact').append(links);
const menu=document.querySelector('.menu');
const nav=document.querySelector('#navigation');
function toggleMenu(open){
    nav.classList.toggle('show',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.textContent=open?'Close':'Menu';
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('show'));
document.addEventListener('click',event=>{
    if(event.target!==menu) toggleMenu(false);
});
document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && nav.classList.contains('show')){
        toggleMenu(false);
        menu.focus();
    }
});
