const projects=[
    [
        8,
        "Snowflake",
        "Airbnb Modern Data Stack",
        "data-engineering-notes-2026/tree/main/Module_14-Projects/airbnb-cloud-analytics-platform",
        "I joined booking, listing and host data to report booking value by host and city while keeping one row per booking.",
        "Amazon S3|Snowflake|dbt|SQL|Python",
        "S3 files|Snowflake staging|Bronze|Validation|Silver|Gold",
        "Rejected rows retain their failure reasons in quarantine. Three dbt snapshots track changes in hosts, listings and bookings. I reconcile the fact table with a wide reporting table to catch duplicate joins. One dbt build recorded 192 passes and one warning across 193 tests.",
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
        "I tested repeatable batches of 100 and 1,000 changes locally. The AWS design uses DMS to capture changes, Glue to merge them into Iceberg tables and Athena to analyse procurement spend.",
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
        "Auto Loader tracks new files. Silver separates rejected records and applies accepted changes in sequence. Gold joins the latest booking state to dimensions. Rerunning unchanged inputs should leave both booking counts and booked value stable."
    ],
    [
        44,
        "AWS",
        "YouTube Trending Data Pipeline",
        "youtube-data-analysis-pipeline",
        "I collect trending videos across ten countries to compare regional patterns. A failed quality check stops publication and sends an alert.",
        "Lambda|AWS Glue|Step Functions|Athena",
        "YouTube API|Lambda|S3 Bronze|Glue Silver|Quality gate|Gold|Athena",
        "Step Functions coordinates ingestion and Glue transformations. A Lambda check inspects row counts, nulls, schema, ranges and freshness. Only passing data reaches Gold. SNS reports the outcome, and Athena queries the tables through the Glue Data Catalog."
    ],
    [
        32,
        "Databricks",
        "ProductPulse AI",
        "productpulse-ai",
        "I built a retail assistant that pairs SQL metrics with evidence from synthetic reviews, support tickets and policy documents.",
        "Databricks|Lakebase|RAG|Streamlit",
        "Retail data|Delta tables|SQL metrics and vector retrieval|Assistant|Streamlit",
        "The structured path computes metrics from retail tables. The retrieval path chunks text and looks up relevant passages in Lakebase. The assistant can use either path or combine them to explain a trend with supporting evidence."
    ],
    [
        37,
        "Databricks",
        "Salesforce Renewal Risk Intelligence Platform",
        "salesforce-renewal-risk-dbx-pipeline",
        "I combined about 50,000 records from five Salesforce objects to help customer success teams identify accounts at risk before renewal.",
        "Salesforce|Lakeflow Connect|Lakeflow Designer|SQL",
        "Salesforce|Lakeflow Connect|Raw tables|Designer|Gold risk model|Serving tables",
        "Lakeflow Connect ingests account, contact, opportunity, case and product usage data incrementally. Designer prepares trusted entities. The Gold model brings support and usage signals together at the account level. Separate development and production schemas keep test refreshes isolated."
    ],
    [
        40,
        "Databricks",
        "Uber Eats Marketplace Lakehouse",
        "uber-eats-marketplace-lakehouse",
        "I built a batch pipeline for 100,000 simulated marketplace records across five datasets. It keeps a history of dimension changes for delivery and order analysis.",
        "PySpark|Auto Loader|Delta Lake|Unity Catalog",
        "Source files|Bronze|Silver|Gold|Genie views",
        "Auto Loader ingests new files into Bronze. Eight quality rules separate invalid rows for review. Silver standardizes the accepted records and tracks changes with SCD Type 2. Gold facts and aggregates feed SQL views for business reporting."
    ]
];
const models={"8": "One fact row per booking. Surrogate keys identify historical dimension records. The OBT keeps the booking grain so its row count and totals can be reconciled against the fact table.", "9": "One row per booking. Booking date measures sales activity and flight date measures travel activity. The airport key comes from the booking. The flight dimension holds the route origin and destination.", "50": "Logical transaction model. Match billed quantities to the order and goods received before settlement. Aggregate receipts by order line and payments by invoice before joining to avoid multiplying amounts.", "44": "Three Gold tables summarize validated video snapshots at different levels of detail. Channel rankings span dates. Compare daily totals with categories only after grouping by region and day.", "32": "Logical model. Daily product measures and issue counts use different grouping keys. Roll up issues to product and date before joining daily sales so each product total is counted once.", "37": "Logical model. Each account combines sales, support and product usage signals. Summarizing cases and usage by account keeps multiple support tickets from duplicating opportunities.", "40": "Logical model. Orders connect customers and merchants to delivery activity and payment records. Summarize transactions and delivery events separately by order before comparing net sales and delivery times.", "50": "PostgreSQL changes move through S3 and Iceberg into procurement reporting. The repository documents local reconciliation separately from the AWS target architecture."};
const root='https://github.com/rohanhrk/';
const tags=list=>list.split('|').map(t=>'<span>'+t+'</span>').join('');
const imagePath=id=>'architecture-'+id+(id===50?'.svg':'.png');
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
<div class="switch" role="group" aria-label="${name} diagrams"><button aria-pressed="true">Architecture</button><button aria-pressed="false">Data model</button></div>
</div>
</div>
<details><summary>How the pipeline works</summary><div class="flow">${tags(flow)}</div><p>${detail}</p></details>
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
function selectDiagram(i,model){
    const [id,,name,,,,,detail]=projects[i];
    const card=work.children[i];
    const image=card.querySelector('img');
    const label=model?'Data model':'Architecture';
    image.src=model?'models-'+id+'.svg':imagePath(id);
    image.alt=name+' · '+label+'. '+(model?models[id]:detail);
    for(const group of [card.querySelector('.switch'),modal.querySelector('.switch')]){
        for(const button of group.children)button.setAttribute('aria-pressed',button.textContent===label);
    }
    diagram.src=image.src;
    diagram.alt=image.alt;
    document.querySelector('#diagram-title').textContent=name;
    document.querySelector('#caption').textContent=model?models[id]:detail;
    scaleImage(false);
}
work.querySelectorAll('.visual').forEach((panel,i)=>{
    panel.querySelector('.thumb').onclick=()=>{
        current=i;
        selectDiagram(i,panel.querySelector('.switch').lastElementChild.matches('[aria-pressed=true]'));
        modal.showModal();
    };
    panel.querySelectorAll('.switch button').forEach((button,j)=>button.onclick=()=>{
        current=i;
        selectDiagram(i,j===1);
        modal.showModal();
    });
});
modal.querySelectorAll('.switch button').forEach((button,j)=>button.onclick=()=>selectDiagram(current,j===1));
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
