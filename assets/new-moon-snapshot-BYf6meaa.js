import{g as e,o as t,s as n}from"./db-BlXCa8V5.js";import{a as r,c as i,d as a,f as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as m}from"./constants-iUwP0Jb4.js";var h={posts:0,views:0,reach:0,followers:0,engagement:0,er:0};function g(){return{...h}}function _(e){return`TRY_CAST(NULLIF(REGEXP_REPLACE(COALESCE(CAST("${t(e)}" AS VARCHAR), ''), '[^0-9.-]', '', 'g'), '') AS DOUBLE)`}function v(e){let n=`NULLIF(CAST(${`"${t(e)}"`} AS VARCHAR), '')`,r=`TRY_CAST(${n} AS DOUBLE)`;return`COALESCE(
    CASE
      WHEN ${r} BETWEEN 20000 AND 80000
      THEN STRFTIME(DATE '1899-12-30' + INTERVAL (CAST(FLOOR(${r}) AS INTEGER)) DAY, '%Y-%m')
      ELSE NULL
    END,
    NULLIF(REGEXP_REPLACE(REGEXP_EXTRACT(COALESCE(${n}, ''), '\\d{4}[-/]\\d{1,2}'), '/', '-'), '')
  )`}function y(e,t){let r=v(e),i=[];return t.startMonth&&i.push(`${r} >= '${n(t.startMonth)}'`),t.endMonth&&i.push(`${r} <= '${n(t.endMonth)}'`),i.length>0?`WHERE ${i.join(` AND `)}`:``}function b(e,t=`Campaign name`){let r=[];return e.startMonth&&r.push(`"Report Period" >= '${n(e.startMonth)}'`),e.endMonth&&r.push(`"Report Period" <= '${n(e.endMonth)}'`),e.clientCode&&r.push(`${D(t)} LIKE '%(${n(e.clientCode)})%'`),r.join(` AND `)}function x(e){let t=e.filter(Boolean).join(` AND `);return t?`WHERE ${t}`:``}function S(){return{ttSpend:0,metaSpend:0,ttReach:0,metaReach:0,ttImpressions:0,metaImpressions:0,ttClicks:0,metaClicks:0,ttEngagement:0,metaEngagement:0,ttCampaigns:0,metaCampaigns:0,ttCPM:0,metaCPM:0,ttCPC:0,metaCPC:0,ttCTR:0,metaCTR:0}}function C(e){let t=e.ttSpend+e.metaSpend,n=e.ttReach+e.metaReach,r=e.ttImpressions+e.metaImpressions,i=e.ttClicks+e.metaClicks,a=e.ttEngagement+e.metaEngagement;return{totalSpend:t,totalReach:n,totalImpressions:r,totalClicks:i,totalEngagement:a,avgCPM:r>0?t/r*1e3:0,avgCPC:i>0?t/i:0,avgCTR:r>0?i/r*100:0,avgER:r>0?a/r*100:0,avgCPE:a>0?t/a:0}}async function w(t){let r=await e(`SELECT column_name FROM information_schema.columns WHERE table_schema = 'main' AND table_name = '${n(t)}'`);return new Set(r.map(e=>String(e.column_name)))}function T(e,t){return t.find(t=>e.has(t))}async function E(e){let t=[];if(e.includes(`nm_monthly_tiktok_ads`))t.push({key:`tt`,platform:`TikTok`,table:f,normalized:!0,nameCol:`Ad name`,campaignCol:`Campaign name`,adIdCol:`Ad ID`,objectiveCol:`Objective`,spendCol:`Spend`,reachCol:`Reach`,impressionsCol:`Impressions`,clicksCol:`Clicks`,cpmCol:`CPM`,cpcCol:`CPC`,ctrCol:`CTR`,cprCol:`CPR`,tableLevel:`ad`});else{let n=[c,i,m].find(t=>e.includes(t));if(n){let e=await w(n);t.push({key:`tt`,platform:`TikTok`,table:n,normalized:!1,nameCol:T(e,[`Ad name`,`Ad group name`,`Campaign name`])||`Campaign name`,campaignCol:T(e,[`Campaign name`]),adIdCol:T(e,[`Ad ID`]),objectiveCol:T(e,[`Advertising objective`]),spendCol:T(e,[`Cost`])||`Cost`,reachCol:T(e,[`Reach`])||`Reach`,impressionsCol:T(e,[`Impressions`])||`Impressions`,clicksCol:T(e,[`Clicks (destination)`])||`Clicks (destination)`,cpmCol:T(e,[`CPM`]),cpcCol:T(e,[`CPC (destination)`]),ctrCol:T(e,[`CTR (destination)`]),cprCol:T(e,[`Cost per result`]),tableLevel:n===`tt_ads`?`ad`:n===`tt_adgroup`?`adset`:`campaign`})}}if(e.includes(`nm_monthly_meta_ads`))t.push({key:`meta`,platform:`Meta`,table:u,normalized:!0,nameCol:`Ad name`,campaignCol:`Campaign name`,adIdCol:`Ad ID`,objectiveCol:`Objective`,spendCol:`Spend`,reachCol:`Reach`,impressionsCol:`Impressions`,clicksCol:`Clicks`,cpmCol:`CPM`,cpcCol:`CPC`,ctrCol:`CTR`,cprCol:`CPR`,tableLevel:`ad`});else{let n=[p,l,d].find(t=>e.includes(t));if(n){let e=await w(n);t.push({key:`meta`,platform:`Meta`,table:n,normalized:!1,nameCol:T(e,[`Ad name`,`Ad set name`,`Campaign name`])||`Campaign name`,campaignCol:T(e,[`Campaign name`,`Ad set name`]),adIdCol:T(e,[`Ad ID`]),objectiveCol:T(e,[`Objective`]),spendCol:T(e,[`Amount spent (SGD)`,`Amount spent`])||`Amount spent (SGD)`,reachCol:T(e,[`Reach`])||`Reach`,impressionsCol:T(e,[`Impressions`])||`Impressions`,clicksCol:T(e,[`Link clicks`])||`Link clicks`,cpmCol:T(e,[`CPM (cost per 1,000 impressions) (SGD)`]),cpcCol:T(e,[`CPC (cost per link click) (SGD)`]),ctrCol:T(e,[`CTR (link click-through rate)`]),cprCol:T(e,[`Cost per results`]),tableLevel:n===`meta_ads`?`ad`:n===`meta_adset`?`adset`:`campaign`})}}return t}function D(e){return`"${t(e)}"`}function O(e,t){let n=`COALESCE(CAST(${D(e.campaignCol||e.nameCol)} AS VARCHAR), '')`,r=e.objectiveCol?`COALESCE(CAST(${D(e.objectiveCol)} AS VARCHAR), '')`:`''`;return t===`traffic`?`(REGEXP_MATCHES(${r}, '(?i)(^|\\W)traffic(\\W|$)') OR REGEXP_MATCHES(${n}, '(?i)(^|\\W)traffic(\\W|$)'))`:`(REGEXP_MATCHES(${r}, '(?i)(^|\\W)(reach|awareness)(\\W|$)') OR REGEXP_MATCHES(${n}, '(?i)(^|\\W)(reach|awareness)(\\W|$)'))`}async function k(n,r,i,a){let o=x([b(i,r.campaignCol||r.nameCol),a?O(r,a):``]),s=(await e(`
    SELECT
      COALESCE(SUM(${_(r.spendCol)}), 0) as spend,
      COALESCE(SUM(${_(r.reachCol)}), 0) as reach,
      COALESCE(SUM(${_(r.impressionsCol)}), 0) as impressions,
      COALESCE(SUM(${_(r.clicksCol)}), 0) as clicks,
      COUNT(*) as row_count
    FROM "${t(r.table)}"
    ${o}
  `))[0]||{},c=Number(s.spend??0),l=Number(s.reach??0),u=Number(s.impressions??0),d=Number(s.clicks??0);return r.key===`tt`?(n.ttSpend+=c,n.ttReach+=l,n.ttImpressions+=u,n.ttClicks+=d,n.ttCPM=n.ttImpressions>0?n.ttSpend/n.ttImpressions*1e3:0,n.ttCPC=n.ttClicks>0?n.ttSpend/n.ttClicks:0,n.ttCTR=n.ttImpressions>0?n.ttClicks/n.ttImpressions*100:0):(n.metaSpend+=c,n.metaReach+=l,n.metaImpressions+=u,n.metaClicks+=d,n.metaCPM=n.metaImpressions>0?n.metaSpend/n.metaImpressions*1e3:0,n.metaCPC=n.metaClicks>0?n.metaSpend/n.metaClicks:0,n.metaCTR=n.metaImpressions>0?n.metaClicks/n.metaImpressions*100:0),Number(s.row_count??0)}async function A(n,r,i){let a=x([b(r,n.campaignCol||n.nameCol),i?O(n,i):``]);if(n.adIdCol){let r=await e(`
      SELECT COUNT(DISTINCT NULLIF(CAST(${D(n.adIdCol)} AS VARCHAR), '')) as cnt
      FROM "${t(n.table)}"
      ${a}
    `),i=Number(r[0]?.cnt??0);if(i>0)return{count:i,fallback:`distinct_ad_id`}}if(n.tableLevel===`ad`){let r=await e(`SELECT COUNT(*) as cnt FROM "${t(n.table)}" ${a}`);return{count:Number(r[0]?.cnt??0),fallback:`ad_row_count`}}if(n.campaignCol){let r=await e(`
      SELECT COUNT(DISTINCT NULLIF(CAST(${D(n.campaignCol)} AS VARCHAR), '')) as cnt
      FROM "${t(n.table)}"
      ${a}
    `);return{count:Number(r[0]?.cnt??0),fallback:`campaign_count`}}let o=await e(`SELECT COUNT(*) as cnt FROM "${t(n.table)}" ${a}`);return{count:Number(o[0]?.cnt??0),fallback:`ad_row_count`}}function j(e,t){let n={none:0,distinct_ad_id:1,ad_row_count:2,campaign_count:3};return n[t]>n[e]?t:e}async function M(n,r,i){let a=x([b(r,n.campaignCol||n.nameCol),O(n,i)]),o=[`${D(n.nameCol)}`,n.adIdCol?`${D(n.adIdCol)}`:`''`,n.campaignCol?`${D(n.campaignCol)}`:`${D(n.nameCol)}`,n.objectiveCol?`${D(n.objectiveCol)}`:`''`],s=i===`awareness`?`SUM(${_(n.reachCol)})`:`SUM(${_(n.clicksCol)})`;return(await e(`
    SELECT
      '${n.platform}' as platform,
      COALESCE(CAST(${o[0]} AS VARCHAR), '') as name,
      COALESCE(CAST(${o[1]} AS VARCHAR), '') as ad_id,
      COALESCE(CAST(${o[2]} AS VARCHAR), '') as campaign_name,
      COALESCE(CAST(${o[3]} AS VARCHAR), '') as objective,
      COALESCE(SUM(${_(n.spendCol)}), 0) as spend,
      COALESCE(SUM(${_(n.reachCol)}), 0) as reach,
      COALESCE(SUM(${_(n.impressionsCol)}), 0) as impressions,
      COALESCE(SUM(${_(n.clicksCol)}), 0) as clicks,
      COALESCE(AVG(${n.cpmCol?_(n.cpmCol):`NULL`}), 0) as cpm_source,
      COALESCE(AVG(${n.cpcCol?_(n.cpcCol):`NULL`}), 0) as cpc_source,
      COALESCE(AVG(${n.ctrCol?_(n.ctrCol):`NULL`}), 0) as ctr_source,
      COALESCE(AVG(${n.cprCol?_(n.cprCol):`NULL`}), 0) as cpr_source
    FROM "${t(n.table)}"
    ${a}
    GROUP BY ${o.join(`, `)}
    ORDER BY ${s} DESC NULLS LAST
    LIMIT 10
  `)).map(e=>{let t=Number(e.spend??0),n=Number(e.impressions??0),r=Number(e.clicks??0),i=Number(e.ctr_source??0);return{platform:e.platform,name:String(e.name||e.campaign_name||`-`),adId:String(e.ad_id||``)||void 0,campaignName:String(e.campaign_name||``)||void 0,objective:String(e.objective||``),spend:t,reach:Number(e.reach??0),impressions:n,clicks:r,cpm:n>0?t/n*1e3:Number(e.cpm_source??0),cpc:r>0?t/r:Number(e.cpc_source??0),ctr:n>0?r/n*100:i>0&&i<1?i*100:i,cpr:Number(e.cpr_source??0)}})}async function N(e,t){let n=await E(e),r=n.map(e=>e.table),i=n.some(e=>e.normalized),a=n.some(e=>!e.normalized),o=n.length===0?`none`:i&&a?`mixed`:i?`monthly`:`raw`,s=S(),c=S(),l={sourceTables:r,adCountFallbacks:[]},u=0,d=0,f={tt:0,meta:0},p={tt:0,meta:0},m=`none`,h=`none`,g=0,_=[],v=[];for(let e of n){g+=await k(s,e,t),await k(c,e,t,`traffic`);let n=await A(e,t,void 0);u+=n.count,f[e.key]+=n.count,m=j(m,n.fallback),l.adCountFallbacks.push({platform:e.platform,table:e.table,scope:`all`,fallback:n.fallback,count:n.count});let r=await A(e,t,`traffic`);d+=r.count,p[e.key]+=r.count,h=j(h,r.fallback),l.adCountFallbacks.push({platform:e.platform,table:e.table,scope:`traffic`,fallback:r.fallback,count:r.count}),_.push(...await M(e,t,`awareness`)),v.push(...await M(e,t,`traffic`))}return s.ttCampaigns=f.tt,s.metaCampaigns=f.meta,c.ttCampaigns=p.tt,c.metaCampaigns=p.meta,_.sort((e,t)=>t.reach-e.reach),v.sort((e,t)=>t.clicks-e.clicks),{sourceMode:o,hasPaidData:g>0,paidSummary:{totals:s,derived:C(s),adCount:u,adCountFallback:m},trafficSummary:{totals:c,derived:C(c),adCount:d,adCountFallback:h},awarenessTop:_.slice(0,3),trafficTop:v.slice(0,3),debug:l}}function P(e){return{...e,er:e.reach>0?e.engagement/e.reach*100:0}}async function F(t,n){let i=g(),c=g(),l=g();if(t.includes(`Meta_NM_Organic_Posts_Insights`)){let t=await e(`
      SELECT
        LOWER(COALESCE(CAST("Platform" AS VARCHAR), '')) as platform,
        COUNT(*) as posts
      FROM "${r}"
      ${y(`Publish Date`,n)}
      GROUP BY LOWER(COALESCE(CAST("Platform" AS VARCHAR), ''))
    `);for(let e of t){let t=String(e.platform??``);t.includes(`facebook`)?i.posts+=Number(e.posts??0):t.includes(`instagram`)&&(c.posts+=Number(e.posts??0))}}if(t.includes(`Meta_NM_Organic_Overview_Insigh`)){let t=y(`Post Date`,n),r=await e(`
      SELECT
        LOWER(COALESCE(CAST("Platform" AS VARCHAR), '')) as platform,
        COALESCE(SUM(${_(`Views`)}), 0) as views,
        COALESCE(SUM(${_(`Reach/ Viewers`)}), 0) as reach,
        COALESCE(SUM(${_(`Follows`)}), 0) as followers,
        COALESCE(SUM(${_(`Content Interactions`)}), 0) as engagement
      FROM "${s}"
      ${t}
      GROUP BY LOWER(COALESCE(CAST("Platform" AS VARCHAR), ''))
    `);for(let e of r){let t=String(e.platform??``).includes(`instagram`)?c:i;t.views+=Number(e.views??0),t.reach+=Number(e.reach??0),t.followers+=Number(e.followers??0),t.engagement+=Number(e.engagement??0)}}if(t.includes(`Tik_Tok_NM_Organic_Posts_Insigh`)){let t=await e(`SELECT COUNT(*) as posts FROM "${o}" ${y(`Post time`,n)}`);l.posts=Number(t[0]?.posts??0)}if(t.includes(`Tik_Tok_NM_Organic_Overview_Ins`)){let t=y(`Post Date`,n),r=await e(`
      SELECT
        COALESCE(SUM(${_(`Video Views `)}), 0) as views,
        COALESCE(SUM(${_(`Reached Audience`)}), 0) as reach,
        COALESCE(SUM(${_(`Net Growth`)}), 0) as followers,
        COALESCE(SUM(${_(`Engagement`)}), 0) as engagement
      FROM "${a}"
      ${t}
    `);l.views=Number(r[0]?.views??0),l.reach=Number(r[0]?.reach??0),l.followers=Number(r[0]?.followers??0),l.engagement=Number(r[0]?.engagement??0)}return{facebook:P(i),instagram:P(c),tiktok:P(l)}}async function I(e,t){let[n,r]=await Promise.all([N(e,t),F(e,t)]);return{paid:n,organic:r}}export{I as fetchNewMoonSnapshot};