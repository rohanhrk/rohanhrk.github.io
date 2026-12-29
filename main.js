const projects=[
    [
        8,
        "Snowflake",
        "Airbnb Modern Data Stack",
        "data-engineering-notes-2026/tree/main/Module_14-Projects/airbnb-cloud-analytics-platform",
        "Booking amounts, property locations and host details arrive in separate files. A booking can appear twice if a report matches it to two versions of the same host.",
        "Amazon S3|Snowflake|dbt|SQL|Python",
        "S3 files|Snowflake staging|Bronze|Validation|Silver|Gold",
        "Snowflake loads booking, listing and host files from S3. dbt quarantines invalid rows, tracks changes with snapshots and builds a booking fact table and a wide reporting table."
    ],
    [
        44,
        "AWS",
        "YouTube Trending Data Pipeline",
        "youtube-data-analysis-pipeline",
        "A global ranking can hide regional preferences. Missing or outdated data from one country can also distort the comparison.",
        "Lambda|AWS Glue|Step Functions|Athena",
        "YouTube API|Lambda|S3 Bronze|Glue Silver|Quality gate|Gold|Athena",
        "Lambda collects trending videos from ten countries. Glue standardizes the records, and Step Functions blocks publication if quality checks fail. Athena exposes daily trends, channel rankings and category view shares."
    ],
    [
        32,
        "Databricks",
        "ProductPulse AI",
        "productpulse-ai",
        "Sales reports show when returns rise. The clues to why they rose are scattered across customer reviews and support tickets.",
        "Databricks|Lakebase|RAG|Streamlit",
        "Retail data|Delta tables|SQL metrics and vector retrieval|Assistant|Streamlit",
        "Databricks SQL calculates return rates and issue counts. The assistant pairs those metrics with relevant passages from Lakebase so users can trace each answer back to its evidence."
    ],
    [
        9,
        "Databricks",
        "Flight Analytics Lakehouse Platform",
        "data-engineering-projects/tree/main/Databricks/flight-analytics-lakehouse-platform",
        "A revised fare can look like another sale. Counting both records inflates passenger demand and the value of bookings on that route.",
        "Databricks|PySpark|Delta Lake|Lakeflow|dbt",
        "CSV feeds|Auto Loader|Bronze Delta|Silver AUTO CDC|Gold star schema",
        "Auto Loader ingests new files. Lakeflow quarantines invalid records and applies corrections with AUTO CDC. dbt joins bookings to flights, airports and passenger history for route and revenue analysis."
    ],
    [
        50,
        "AWS",
        "Enterprise Procure-to-Pay (P2P) Lakehouse",
        "data-engineering-projects/tree/main/enterprise-p2p-aws-lakehouse",
        "The purchase order, receipt and invoice can each show a different quantity. Finance needs to find the mismatch before approving payment.",
        "PostgreSQL|AWS DMS|AWS Glue|PySpark|Apache Iceberg",
        "PostgreSQL|AWS DMS|Amazon S3|Glue and Iceberg|Athena",
        "In the AWS design, DMS captures PostgreSQL changes in S3. Glue merges them into Iceberg tables and compares orders, receipts and invoices to flag discrepancies for review in Athena."
    ],
    [
        37,
        "Databricks",
        "Salesforce Renewal Risk Intelligence Platform",
        "salesforce-renewal-risk-dbx-pipeline",
        "A renewal date alone tells the team little about customer satisfaction. Falling usage and unresolved tickets can reveal risks that a sales report misses.",
        "Salesforce|Databricks|PySpark|Delta Lake|SQL",
        "Salesforce objects|Batch ingestion|Bronze and Silver|Gold risk model|Serving tables",
        "The pipeline brings together account, contact, opportunity, support-case and product-usage data. It prepares the source records for analysis and combines renewal context, customer activity and open issues into an account-level risk view."
    ],
    [
        40,
        "Databricks",
        "Uber Eats Marketplace Lakehouse",
        "uber-eats-marketplace-lakehouse",
        "Busy restaurants can have more late orders simply because they handle more deliveries. Raw counts make it hard to tell where delays are most frequent.",
        "PySpark|Auto Loader|Delta Lake|Unity Catalog",
        "Source files|Bronze|Silver|Gold|Genie views",
        "Auto Loader ingests marketplace events. Spark SQL flags invalid rows and tracks changes to customers and merchants. Gold tables feed Genie views for order and delivery analysis."
    ]
];
const pipelineStories={
    "8": [
        "Which cities bring in the most booking value?",
        "Compare booking value by city and host while counting each stay once.",
        "The booking file contains the amount, the listing file contains the city, and the host file identifies who manages the property. Snowflake loads all three from Amazon S3. I use dbt to set aside invalid records and link each booking to its property and host."
    ],
    "50": [
        "A supplier bills for 100 units. The warehouse received 90. Should finance pay the full invoice?",
        "Flag the 10-unit difference and trace it back to the original records.",
        "I modeled the purchasing process in PostgreSQL, from requisitions to supplier payments. In the proposed AWS pipeline, DMS copies changes to S3. Glue matches invoice lines to orders and receipts, and finance can query discrepancies in Athena."
    ],
    "9": [
        "Did bookings grow, or did the airline just correct a fare?",
        "Update the fare while keeping one booking, so route comparisons stay accurate.",
        "Databricks picks up new files for bookings, flights, airports and passengers. Lakeflow sets aside invalid records and uses the booking ID to apply corrections. If a fare changes from ₹5,000 to ₹4,500, the total falls by ₹500 and the booking count stays at one. dbt then links the booking to its route and passenger history."
    ],
    "44": [
        "Which video categories attract the most views in each market?",
        "Compare daily view share across ten countries using data that passes quality checks.",
        "AWS Lambda collects each country’s trending list on a schedule. Glue puts the records into a common format. The pipeline checks for missing fields and outdated data before publishing. If a check fails, it stops the update and sends an alert. Athena lets analysts compare categories by country and date."
    ],
    "32": [
        "Why are customers returning this product more often?",
        "Check the figures against customer feedback before changing a product or its size guide.",
        "The assistant uses Databricks SQL to compare orders and returns over time. It then searches for relevant passages in customer reviews, support tickets and policy documents. For example, a rise in returns might coincide with repeated complaints about sizing. The answer includes references so the reader can check the evidence."
    ],
    "37": [
        "Which accounts need attention before renewal?",
        "Prioritise outreach and see which issues to raise on each call.",
        "Lakeflow imports Salesforce changes into Databricks. The pipeline groups records by account and scores renewal risk using contract dates, product usage and open cases. The team gets a ranked list with the reasons behind each score."
    ],
    "40": [
        "Which restaurants have an unusually high rate of late deliveries?",
        "Compare late orders as a share of total deliveries for each restaurant.",
        "Spark checks incoming files and links orders to delivery events. The model keeps historical merchant details so orders stay tied to the correct restaurant even after a name change. Analysts can then compare late deliveries with total orders over the same period."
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
const projectStatus={50:"Proposed AWS design"};
const switches=id=>gallery[id].map(([label],j)=>`<button data-index="${j}" aria-pressed="${j===0}">${label}</button>`).join('');
const filters=document.querySelector('#filters');
const work=document.querySelector('#work');
const featuredIds=new Set([8,44,32]);
const aiIds=new Set([32,37]);
const projectScope={
    8:'One dbt run completed 193 tests with 192 passes and one warning.',
    44:'The pipeline compares trending videos across 10 countries.',
    32:'The demo uses synthetic reviews and support tickets alongside policy documents.',
    9:'Four source files connect bookings with flights, passengers and airports.',
    50:'I reconciled 86,872 records in PostgreSQL. The AWS diagram shows the proposed architecture.',
    37:'The risk model draws on about 50,000 records from five Salesforce objects.',
    40:'The latest run landed 12 source datasets and recorded 4,206 rows across the Bronze raw tables.'
};
filters.innerHTML=['All','Featured','AWS','Databricks','Snowflake','AI integration'].map(t=>`<button aria-pressed="${t==='All'}">${t}</button>`).join('');
work.innerHTML=projects.map(([id,group,name,repo,intro,stack,flow,detail])=>`
<article id="${id===32?'productpulse':'project-'+id}" data-group="${group}">
<div class="project">
<div><div class="meta">${group}${featuredIds.has(id)?'<span class="featured">Featured</span>':''}${projectStatus[id]?'<span class="status">'+projectStatus[id]+'</span>':''}</div><h3>${name}</h3>
<div class="problem"><span>Business problem</span><h4>${pipelineStories[id][0]}</h4><p>${intro}</p></div>
<p class="decision"><b>Use case</b> ${pipelineStories[id][1]}</p><div class="tags">${tags(stack)}</div>
<div class="sources"><a href="${root+repo}" target="_blank" rel="noopener">View on GitHub</a></div></div>
<div class="visual">
<button class="thumb" aria-label="Enlarge diagram for ${name}"><img loading="lazy" src="${imagePath(id)}" alt="${name} architecture"></button>
<div class="switch" role="group" aria-label="${name} diagrams">${switches(id)}</div>
</div>
</div>
<details>
    <summary>How the pipeline works</summary>
    <p style="margin-top:8px">${pipelineStories[id][2]}</p>
    <p class="scope"><b>Project detail</b> ${projectScope[id]}</p>
    <div class="flow">${tags(flow)}</div>
</details>
</article>`).join('');
filters.onclick=e=>{
    if(e.target.tagName!=='BUTTON')return;
    for(const b of filters.children)b.setAttribute('aria-pressed',b===e.target);
    const category=e.target.textContent;
    projects.forEach(([id,group],i)=>{
        const visible=category==='All'||category===group||
            (category==='Featured'&&featuredIds.has(id))||
            (category==='AI integration'&&aiIds.has(id));
        work.children[i].hidden=!visible;
    });
};
document.querySelector('#about a[href="#productpulse"]').addEventListener('click',()=>{
    if(document.getElementById('productpulse').hidden)filters.firstElementChild.click();
});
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
modal.addEventListener('click',event=>{
    if(event.target===modal)modal.close();
});
zoom.onclick=diagram.onclick=()=>scaleImage(!view.classList.contains('large'));
document.querySelector('#close').onclick=()=>modal.close();
const skills={
    "Programming & processing": "Python|SQL|Apache Spark (PySpark)|Jinja",
    "Pipelines & orchestration": "ETL & ELT|Incremental processing|dbt|Apache Airflow|Apache Kafka|AWS Step Functions|Amazon Kinesis",
    "Warehousing & data modeling": "Snowflake|Amazon Redshift|Dimensional modeling|SCD Type 2|Medallion architecture|Data quality",
    "Databricks": "Delta Lake|Unity Catalog|Auto Loader|Lakeflow Connect & Designer|Lakebase|Databricks Apps",
    "AWS services": "Amazon S3|AWS Glue|AWS Lambda|Amazon Athena|Amazon EMR|Amazon RDS|IAM|CloudWatch",
    "AI integration": "Large language models|Retrieval-augmented generation (RAG)|Vector search|AI agents|Model Context Protocol (MCP)|Streamlit",
    "Development tools": "Git|GitHub|Docker|Bitbucket"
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
