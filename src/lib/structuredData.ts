import { guides, socialPreview, resourcePath, checklistPath, checklistPdf } from "../constants/resources";
import { breadcrumbsFor, services, type Service } from "../constants/services";

export const structuredData = (path: string, origin: string) => {
  const provider = {
    "@type": "Person",
    "@id": origin + "/#gareth",
    name: "Gareth Reeves",
    url: origin + "/about/",
    jobTitle: "Proofreader",
    workLocation: { "@type": "City", name: "Cambridge", containedInPlace: { "@type": "Country", name: "United Kingdom" } },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Durham University" },
    hasCredential: { "@type": "EducationalOccupationalCredential", name: "PhD in English literature" },
    sameAs: ["https://www.linkedin.com/in/gareth-reeves-phd-63415128/"],
  };
  const describe = (service: Service) => ({
    "@type": "Service",
    "@id": origin + service.path + "#service",
    url: origin + service.path,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    areaServed: { "@type": "Country", name: "United Kingdom" },
    provider: { "@id": provider["@id"] },
  });
  const graph: object[] = [provider];
  const guide = guides.find(item => item.path === path);
  if (guide || path === checklistPath) {
    const url = origin + path;
    const title = guide?.title || "Thesis submission checklist";
    graph.push(guide ? {
      "@type": "Article", headline: title, description: guide.description,
      url, mainEntityOfPage: url, inLanguage: "en-GB",
      image: origin + socialPreview(path).image,
      author: { "@id": provider["@id"] },
    } : {
      "@type": "WebPage", name: title, url, inLanguage: "en-GB",
      encoding: { "@type": "MediaObject", contentUrl: origin + checklistPdf, encodingFormat: "application/pdf" },
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Resources", item: origin + resourcePath },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    });
  }
  const current = services.find(service => service.path === path);
  if (current) {
    graph.push(describe(current), {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbsFor(current).map(({ name, path }, i) => ({
        "@type": "ListItem", position: i + 1, name, item: origin + path,
      })),
    });
  } else if (path === "/services/") {
    graph.push(...services.map(describe));
  }
  return { "@context": "https://schema.org", "@graph": graph };
};
