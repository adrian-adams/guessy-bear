
import type { Block } from "@blocknote/core";
import { type Job, JobSchema } from "../types";
import * as z from 'zod'

export const rawJobs: Omit<Job, 'slug'>[] = [
   {
    id: 1,
    title: "Website Redesign",
    brief: [
      {
        id: "block-1",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Project Overview",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-2",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Redesign the Greenleaf Organics website with a modern visual identity and improved user experience. The new website should communicate the brand's commitment to sustainable and organic products.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 1,
    resourceIds: [3, 2, 7],
    createdById: 1,
    dueDate: "2026-12-22",
    createdAt: "2026-11-20",
  },
  {
    id: 2,
    title: "Winter Social Media Campaign",
    brief: "Create a collection of social media assets promoting the winter product range. Include Instagram posts, stories and Facebook banners.",
    customerId: 1,
    resourceIds: [2, 13, 10],
    createdById: 4,
    dueDate: "2026-12-18",
    createdAt: "2026-12-01",
  },
  {
    id: 3,
    title: "Coffee Subscription Landing Page",
    brief: [
      {
        id: "block-3",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Landing Page Requirements",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-4",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Develop a responsive landing page for the new Urban Grind coffee subscription service. Include subscription benefits, pricing information, customer testimonials and a prominent call to action.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 2,
    resourceIds: [3, 6, 11],
    createdById: 4,
    dueDate: "2026-12-28",
    createdAt: "2026-12-03",
  },
  {
    id: 4,
    title: "Monthly Email Newsletter",
    brief: "Design and develop a responsive HTML email newsletter featuring the latest coffee products, promotions and company updates.",
    customerId: 2,
    resourceIds: [10, 5, 6],
    createdById: 8,
    dueDate: "2026-12-16",
    createdAt: "2026-12-05",
  },
  {
    id: 5,
    title: "Summer Collection Photography",
    brief: [
      {
        id: "block-5",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Photography Brief",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-6",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Capture a series of lifestyle and product photographs for the upcoming summer collection. Images should reflect a relaxed coastal aesthetic and be suitable for website banners and social media.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 3,
    resourceIds: [5, 7, 13],
    createdById: 2,
    dueDate: "2026-12-30",
    createdAt: "2026-12-04",
  },
  {
    id: 6,
    title: "Brand Identity Refresh",
    brief: "Develop an updated brand identity including a revised colour palette, typography, logo variations and a set of brand guidelines.",
    customerId: 4,
    resourceIds: [2, 7, 10],
    createdById: 1,
    dueDate: "2027-01-12",
    createdAt: "2026-12-06",
  },
  {
    id: 7,
    title: "Google Analytics Audit",
    brief: [
      {
        id: "block-7",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Audit Objectives",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-8",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Review the existing Google Analytics configuration, identify tracking issues and assess current conversion events. Provide recommendations for improving reporting accuracy.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 4,
    resourceIds: [14, 9],
    createdById: 4,
    dueDate: "2026-12-19",
    createdAt: "2026-12-07",
  },
  {
    id: 8,
    title: "Product Catalogue Design",
    brief: "Design a digital product catalogue showcasing the latest indoor plant collection. Include product descriptions, pricing and high-quality product imagery.",
    customerId: 5,
    resourceIds: [5, 10, 13],
    createdById: 8,
    dueDate: "2027-01-08",
    createdAt: "2026-12-08",
  },
  {
    id: 9,
    title: "E-commerce Improvements",
    brief: [
      {
        id: "block-9",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Development Requirements",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-10",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Improve the product browsing experience by introducing category filters, improved search functionality and a simplified shopping cart experience.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 5,
    resourceIds: [3, 6, 11],
    createdById: 1,
    dueDate: "2027-01-15",
    createdAt: "2026-12-09",
  },
  {
    id: 10,
    title: "Interior Design Brochure",
    brief: "Create a premium digital brochure showcasing recent residential interior design projects. The brochure should include project photography, descriptions and contact information.",
    customerId: 6,
    resourceIds: [2, 5, 10],
    createdById: 4,
    dueDate: "2026-12-29",
    createdAt: "2026-12-09",
  },
  {
    id: 11,
    title: "SEO Content Strategy",
    brief: [
      {
        id: "block-11",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Content Strategy",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-12",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Research relevant keywords and develop an SEO content strategy to improve organic search visibility. Include proposed blog topics, target keywords and recommended publishing frequency.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 7,
    resourceIds: [10, 14, 15],
    createdById: 8,
    dueDate: "2027-01-05",
    createdAt: "2026-12-10",
  },
  {
    id: 12,
    title: "Social Media Content Calendar",
    brief: "Prepare a monthly social media content calendar covering Instagram and Facebook. Include post concepts, captions, hashtags and suggested publishing dates.",
    customerId: 7,
    resourceIds: [13, 15, 4],
    createdById: 4,
    dueDate: "2026-12-20",
    createdAt: "2026-12-10",
  },
  {
    id: 13,
    title: "Portfolio Website Development",
    brief: [
      {
        id: "block-13",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Website Scope",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-14",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Develop a portfolio website showcasing the studio's photography and creative work. Include a project gallery, individual project pages and a contact form.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 8,
    resourceIds: [3, 7, 11],
    createdById: 1,
    dueDate: "2027-01-20",
    createdAt: "2026-12-11",
  },
  {
    id: 14,
    title: "Website Performance Report",
    brief: "Analyse website performance using Google Analytics and Search Console. Prepare a report covering traffic trends, user engagement, conversions and recommendations.",
    customerId: 8,
    resourceIds: [14, 9, 4],
    createdById: 8,
    dueDate: "2026-12-23",
    createdAt: "2026-12-11",
  },
  {
    id: 15,
    title: "Brand Voice and Copywriting",
    brief: [
      {
        id: "block-15",
        type: "heading",
        props: {
          level: 3,
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Copywriting Brief",
            styles: {},
          },
        ],
        children: [],
      },
      {
        id: "block-16",
        type: "paragraph",
        props: {
          textColor: "default",
          backgroundColor: "default",
          textAlignment: "left",
        },
        content: [
          {
            type: "text",
            text: "Develop a consistent brand voice and tone for Golden Hour Studio. Write introductory website copy, an about section and short descriptions for the studio's core services.",
            styles: {},
          },
        ],
        children: [],
      },
    ] as Block[],
    customerId: 8,
    resourceIds: [10, 15, 2],
    createdById: 2,
    dueDate: "2027-01-10",
    createdAt: "2026-12-12",
  },
];

export const jobs = z.array(JobSchema).parse(rawJobs)