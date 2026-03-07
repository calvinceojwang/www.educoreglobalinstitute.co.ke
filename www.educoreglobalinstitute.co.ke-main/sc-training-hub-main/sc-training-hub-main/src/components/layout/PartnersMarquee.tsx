const partners = [
  // Tech Certification Bodies
  { name: "PECB", logo: "https://pecb.com/includes/images/PECB-Logo.svg" },
  { name: "Cisco", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/1200px-Cisco_logo_blue_2016.svg.png" },
  { name: "CompTIA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/CompTIA_logo.svg/2560px-CompTIA_logo.svg.png" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png" },
  { name: "AWS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/1024px-Amazon_Web_Services_Logo.svg.png" },
  { name: "Google Cloud", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" },
  { name: "Oracle", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Oracle_logo.svg/2560px-Oracle_logo.svg.png" },
  { name: "PMI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/PMI_Logo.svg/1200px-PMI_Logo.svg.png" },
  { name: "Red Hat", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" },
  { name: "VMware", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Vmware.svg/1200px-Vmware.svg.png" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png" },
  { name: "SAP", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/SAP_2011_logo.svg/1200px-SAP_2011_logo.svg.png" },
  
  // International Bodies & Security
  { name: "ISO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/ISO_Logo_%28Red_square%29.svg/1200px-ISO_Logo_%28Red_square%29.svg.png" },
  { name: "ISACA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/ISACA_logo.svg/1200px-ISACA_logo.svg.png" },
  { name: "ISC2", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/ISC2_logo.svg/1200px-ISC2_logo.svg.png" },
  { name: "AXELOS", logo: "https://www.youracclaim.com/assets/orgs/axelos-logo-0b8ca34f39af2a979a9cc7ee2d9d59e3.png" },
  { name: "Scrum.org", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Scrum.org-Logo.svg/1200px-Scrum.org-Logo.svg.png" },
  { name: "Salesforce", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/2560px-Salesforce.com_logo.svg.png" },
  { name: "Fortinet", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Fortinet_logo.svg/2560px-Fortinet_logo.svg.png" },
  { name: "Palo Alto", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Palo_Alto_Networks_2020_Logo.svg/2560px-Palo_Alto_Networks_2020_Logo.svg.png" },
  
  // Finance & Accounting
  { name: "ACCA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/ACCA_logo.svg/1200px-ACCA_logo.svg.png" },
  { name: "CFA Institute", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/CFA_Institute_logo.svg/2560px-CFA_Institute_logo.svg.png" },
  { name: "IIA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/IIA_Logo.svg/1200px-IIA_Logo.svg.png" },
  { name: "CIMA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/CIMA_logo.svg/1200px-CIMA_logo.svg.png" },
  { name: "AICPA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/AICPA_logo.svg/1200px-AICPA_logo.svg.png" },
  
  // Quality, Data & Analytics
  { name: "Six Sigma", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Six_sigma_-_2.svg/1200px-Six_sigma_-_2.svg.png" },
  { name: "Tableau", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Tableau_Logo.png/1200px-Tableau_Logo.png" },
  { name: "Splunk", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Splunk-Logo.svg/2560px-Splunk-Logo.svg.png" },
  { name: "Snowflake", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Snowflake_Logo.svg/2560px-Snowflake_Logo.svg.png" },
  { name: "Databricks", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Databricks_Logo.png/1200px-Databricks_Logo.png" },
  
  // Cloud & DevOps
  { name: "Docker", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Docker_%28container_engine%29_logo.svg/2560px-Docker_%28container_engine%29_logo.svg.png" },
  { name: "Kubernetes", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Kubernetes_logo_without_workmark.svg/1200px-Kubernetes_logo_without_workmark.svg.png" },
  { name: "HashiCorp", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Terraform_Logo.svg/1200px-Terraform_Logo.svg.png" },
  { name: "GitHub", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Octicons-mark-github.svg/1200px-Octicons-mark-github.svg.png" },
  { name: "GitLab", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/GitLab_logo.svg/2560px-GitLab_logo.svg.png" },
  
  // Safety & HR
  { name: "NEBOSH", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/NEBOSH_Logo.svg/1200px-NEBOSH_Logo.svg.png" },
  { name: "SHRM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/SHRM_logo.svg/1200px-SHRM_logo.svg.png" },
  { name: "CIPD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/CIPD_Logo.svg/1200px-CIPD_Logo.svg.png" },
];

export function PartnersMarquee() {
  return (
    <div className="bg-foreground/5 py-8 overflow-hidden">
      <div className="container mx-auto px-4 mb-6">
        <p className="text-center text-sm font-medium text-muted-foreground">
          Trusted by leading certification bodies worldwide
        </p>
      </div>
      <div className="relative flex overflow-hidden">
        {/* First set of logos */}
        <div className="flex animate-marquee whitespace-nowrap">
          {partners.map((partner, index) => (
            <div
              key={`first-${index}`}
              className="mx-4 flex flex-col items-center justify-center min-w-[120px] h-20 bg-card rounded-xl px-4 py-2 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`}
                className="h-8 w-auto max-w-[80px] object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="hidden text-xs font-semibold text-muted-foreground mt-1">
                {partner.name}
              </span>
              <span className="text-[10px] text-muted-foreground/70 mt-1">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
        {/* Second set of logos for seamless loop */}
        <div className="flex animate-marquee2 whitespace-nowrap absolute top-0">
          {partners.map((partner, index) => (
            <div
              key={`second-${index}`}
              className="mx-4 flex flex-col items-center justify-center min-w-[120px] h-20 bg-card rounded-xl px-4 py-2 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`}
                className="h-8 w-auto max-w-[80px] object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="hidden text-xs font-semibold text-muted-foreground mt-1">
                {partner.name}
              </span>
              <span className="text-[10px] text-muted-foreground/70 mt-1">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
