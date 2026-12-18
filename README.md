# GitShowcase
Generate developer social cards and custom README files

GitShowcase is a React single-page application designed for developers to transform GitHub repository metrics into visual assets and documentation. By fetching repository data directly from the GitHub REST API v3, GitShowcase enables users to generate customized developer social cards, export high-resolution image assets, build Shields.io markdown badges, and construct structured README files. The application combines visual customization with local caching to simplify developer workflow and repository presentation.

## 🌟 Highlights

- **Data-Driven Social Cards**: Render repository statistics, commit history, and language distributions directly onto visual preview cards.
- **High-Resolution Export**: Export customized visual cards as 2x Retina PNG images or copy visual outputs directly to the system clipboard.
- **Dynamic README Builder**: Generate structured Markdown README documents equipped with Shields.io badges and project-specific setup commands.
- **Visual Theme Selection**: Apply theme styles including liquidglass, cyberpunk, tokyonight, nord, crt, and monochrome across user interfaces and card designs.
- **Tech Stack Detection**: Match repository topics and programming languages against keyword definitions to tag project technologies automatically.

## ✨ Features

- **GitHub Repository Data Fetching**: Fetches repository details, language breakdowns, and commit activity from GitHub REST API v3 with client-side caching in sessionStorage.
- **Social Card & Image Export**: Renders customizable social cards and exports them as high-resolution (2x Retina) PNG images or copies them directly to the system clipboard.
- **Custom README & Badge Generation**: Generates custom Markdown README files featuring dynamic Shields.io badges and language-specific setup commands, alongside a standalone badge builder.
- **Theme Customization**: Provides predefined visual themes including liquidglass, cyberpunk, tokyonight, nord, crt, and monochrome for cards and UI interfaces.
- **Tech Stack Detection**: Detects tech stack tags by matching repository topics against predefined keyword mappings combined with top programming languages.

## 🏗️ Architecture and Design

GitShowcase is structured as a client-side React single-page application built with Vite, Tailwind CSS, and Motion. The application communicates with external REST endpoints to retrieve live metrics and render dynamic preview components.

- **UI Component Layer**: Manages interactive elements, repository search, social card display, theme selection, and README output. Core paths include `src/App.tsx`, `src/components/SocialCard.tsx`, `src/components/ReadmeGenerator.tsx`, `src/components/HeroSearch.tsx`, and `src/components/BadgeBuilder.tsx`.
- **Service & Data Layer**: Encapsulates external API interaction and caching logic within `src/services/github.ts`, handling requests to the GitHub REST API v3 and persisting responses to `sessionStorage`.
- **Types & Constants Layer**: Provides schema definitions and mapping rules, including theme mappings in `src/types/theme.ts`, card types in `src/types/card.ts`, language mappings in `src/constants/languages.ts`, and sample data in `src/constants/samples.ts`.

## 📁 Project Structure

```text
developer-social-cards/
├── public/
│   └── assets/
│       └── aistudio/
│           └── ...
├── src/
│   ├── components/
│   │   ├── AnimatedList.css
│   │   ├── AnimatedList.tsx
│   │   ├── BadgeBuilder.tsx             # Component providing customizable badge creation tools
│   │   ├── CardControls.tsx
│   │   ├── HeroSearch.tsx
│   │   ├── LetterGlitch.css
│   │   ├── LetterGlitch.tsx
│   │   ├── Navbar.tsx
│   │   ├── ReadmeGenerator.tsx          # Component producing markdown text with live badges and…
│   │   ├── RepoActivityView.tsx
│   │   ├── SocialCard.tsx
│   │   ├── TextType.css
│   │   ├── TextType.tsx
│   │   └── Toast.tsx
│   ├── constants/
│   │   ├── languages.ts                 # Lookup mappings for tech stack detection and language icons
│   │   └── samples.ts
│   ├── services/
│   │   └── github.ts                    # Data service querying GitHub REST API v3 with browser…
│   ├── types/
│   │   ├── card.ts
│   │   ├── github.ts
│   │   └── theme.ts                     # Definitions for theme styling configurations
│   ├── App.tsx                      # Main application component managing layout, search, social…
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

The GitShowcase repository organizes logic into component, service, type, and constant layers within the `src` directory. State and utility mapping functions are separated from visual rendering components to ensure maintainable code boundaries.

## 🔄 How It Works

1. User enters a GitHub repository path or chooses from sample projects in the UI.
2. src/services/github.ts requests repository stats, languages, and commit activity from GitHub API v3, saving results to sessionStorage.
3. Tech stack tags are calculated from top languages and topics defined in src/constants/languages.ts.
4. The social card component presents the project details formatted according to the active visual theme.
5. Users export the rendered card as a 2x Retina PNG image or generate custom README markdown featuring dynamic Shields.io badges.

## 🛠️ Tech Stack

- **TypeScript**: Language used for client-side code and type definitions.
- **React**: Framework used for single-page application UI rendering.
- **Tailwind CSS**: Framework used for styling interface components and theme profiles.
- **Express**: Framework included within the application backend tooling stack.
- **Vite**: Build tool and local server utility.
- **Motion**: Animation library for user interface components.
- **html-to-image**: Library used to transform DOM nodes into exported image files.
- **GitHub REST API**: External service for fetching repository metadata, language ratios, and commit details.
- **Shields.io**: External badge generation service used within generated README markdown.
- **Google Gemini API**: Configured AI service integration endpoint.

## ⚙️ Environment Variables

Configure the following environment variables when integrating external services or deploying the application:

- `GEMINI_API_KEY`: API key for accessing Google Gemini services. Set to `your_value_here`.
- `APP_URL`: Base URL host address for the application. Set to `your_value_here`.
- `DISABLE_HMR`: Flag to disable Hot Module Replacement during development. Set to `your_value_here`.

## 🚀 Getting Started

### Prerequisites

Install Bun on your local machine to execute package scripts.

### Installation

Install the project dependencies:

```bash
bun install
```

### Running Development Server

Start the local development server:

```bash
bun run dev
```

### Building for Production

Compile the production build assets:

```bash
bun run build
```

Preview the generated production build locally:

```bash
bun run preview
```

### Maintenance Commands

Clean project build cache and generated files:

```bash
bun run clean
```

Run the linter across application files:

```bash
bun run lint
```

## 🔒 Privacy & Security

- GitHub Personal Access Tokens provided by users are passed directly in HTTP headers to GitHub REST API without being stored on external servers.
- GitHub repository responses are cached locally within browser sessionStorage for up to 10 minutes.
