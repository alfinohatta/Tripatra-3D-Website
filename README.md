# Tripatra 3D Website

This is a modern, interactive, and realistic 3D website for Tripatra, a leading EPC company in Indonesia. The project is built with Next.js and showcases the company's services, projects, and values in a visually engaging way.

## Project Structure

The project follows a standard Next.js App Router structure:

-   `src/app/`: Contains the main application pages and layouts.
    -   `layout.tsx`: The root layout for the entire application.
    -   `page.tsx`: The main entry point for the homepage.
    -   `globals.css`: Global styles and Tailwind CSS configuration.
-   `src/components/`: Contains all the reusable React components.
    -   `sections/`: Components for each section of the homepage (e.g., About, Services, Contact).
    -   `ui/`: Reusable UI components from ShadCN (e.g., Button, Card).
    -   `header.tsx`: The main navigation header.
    -   `footer.tsx`: The application footer.
-   `src/lib/`: Contains utility functions and libraries.
    -   `utils.ts`: General utility functions, including `cn` for combining class names.
-   `public/`: Static assets like images and fonts.
-   `tailwind.config.ts`: Configuration file for Tailwind CSS.
-   `next.config.ts`: Configuration file for Next.js.

## Tools and Frameworks

This project is built with a modern tech stack, including:

-   **[Next.js](https://nextjs.org/)**: A React framework for building production-grade applications.
-   **[React](https://react.dev/)**: A JavaScript library for building user interfaces.
-   **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that enhances code quality.
-   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
-   **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, reusable components.
-   **[Lucide React](https://lucide.dev/)**: A library of simply beautiful open-source icons.

## Getting Started

To get the project up and running on your local machine, follow these steps:

### Prerequisites

Make sure you have Node.js and npm (or yarn/pnpm) installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the application in development mode. Open [http://localhost:3000](http://localhost:3000) (or the port specified in your console) to view it in your browser. The page will auto-update as you make changes to the code.
