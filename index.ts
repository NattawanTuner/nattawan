export interface Project {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    liveUrl: string;
    sourceCodeUrl: string;
}

export interface Testimonial {
    id: string;
    name: string;
    feedback: string;
    position?: string;
    company?: string;
}