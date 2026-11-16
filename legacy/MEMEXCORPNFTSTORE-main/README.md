# MEMEXCORP Store

Welcome to the MEMEXCORP Store, your one-stop shop for exclusive Printify products and a showcase of our NFT collections! This application is built with Next.js, Tailwind CSS, and integrates with Printify and OpenSea APIs.

## Features

-   **Printify Product Display**: Browse and discover unique products from our Printify store.
-   **NFT Collection Showcase**: Explore our MEMEXCORP, EVILDOGES, DRIPPINGDOGES, and SPACEGEMS NFT collections, along with specific individual NFTs.
-   **NFT Holder Discounts (Upcoming)**: Information on exclusive discounts and benefits for NFT holders.
-   **Metaverse Integration**: Links to our metaverse spaces.
-   **Responsive Design**: A seamless experience across various devices.
-   **Neon Aesthetic**: A striking visual design with glowing elements.

## Setup

### 1. Clone the Repository

\`\`\`bash
git clone <your-repo-url>
cd memexcorp-store
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

### 3. Environment Variables

Create a `.env.local` file in the root of your project and add the following environment variables:

\`\`\`
PRINTIFY_API_TOKEN=your_printify_api_token_here
PRINTIFY_SHOP_ID=your_printify_shop_id_here
OPENSEA_API_KEY=your_opensea_api_key_here
\`\`\`

-   **`PRINTIFY_API_TOKEN`**: Obtain this from your Printify account settings.
-   **`PRINTIFY_SHOP_ID`**: You can find your shop ID by making a request to the Printify API's `/shops` endpoint after authenticating with your API token.
-   **`OPENSEA_API_KEY`**: Obtain this from your OpenSea developer dashboard.

### 4. Run the Development Server

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `app/`: Next.js App Router pages and API routes.
    -   `api/`: Backend API routes for Printify and OpenSea.
        -   `printify/products/route.ts`: Fetches products from Printify.
        -   `opensea/nfts/route.ts`: Fetches NFTs from OpenSea collections or by contract address/token ID.
    -   `about-us/page.tsx`: About Us page.
    -   `metaverses/page.tsx`: Page listing metaverse spaces.
    -   `nft-discounts/page.tsx`: Page detailing NFT holder discounts and showcasing NFTs.
    -   `store/page.tsx`: Main store page displaying Printify products.
    -   `page.tsx`: The main landing page.
    -   `layout.tsx`: Root layout for the application.
    -   `globals.css`: Global styles, including the neon aesthetic.
-   `components/`: Reusable React components.
    -   `nft-card.tsx`: Component to display individual NFTs.
    -   `product-card.tsx`: Component to display individual Printify products.
    -   `theme-provider.tsx`: Theme provider for the application.
    -   `ui/`: Shadcn UI components.
-   `public/`: Static assets like images.
-   `lib/`: Utility functions and types.
-   `tailwind.config.ts`: Tailwind CSS configuration.

## Deployment

This project can be easily deployed to Vercel. Ensure your environment variables are configured in your Vercel project settings.
