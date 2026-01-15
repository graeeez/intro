import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>When I think about a “perfect” website, I am more drawn to how it looks, especially its design, layout, and overall user experience. Visual elements are what users notice first, and a clean, well-designed interface can make a website more engaging and easier to use. I find myself naturally interested in UI/UX, animations, and layouts because I believe design is one of my strengths. At the same time, I recognize that logic and functionality are just as important, even though they are more challenging for me. Building features, handling data flow, and implementing system logic can be difficult, but I see them as areas where I still need to grow. Instead of avoiding them, I view logic as a skill that can be improved through practice and experience. Overall, I am drawn to design because it allows me to express creativity and create meaningful first impressions, while logic represents an opportunity for growth. By strengthening my weaknesses and building on my strengths, I hope to create websites that are not only visually appealing but also functional and reliable.</p>
         
        <p>As I continue to develop my skills, I am eager to learn and improve using modern technologies and frameworks. I am particularly interested in React and Next.js because they are widely used for building responsive and high-performance web applications. These tools make it easier to create dynamic user interfaces while maintaining a smooth and efficient user experience. I am also interested in learning Tailwind CSS, as I have not yet tried using it. Exploring Tailwind will help me streamline my design workflow and create clean, consistent layouts more efficiently, further enhancing my strengths in UI development.</p>
         
        <p>Alongside these technologies, One specific feature I’ve seen on modern websites that I’ve always wondered how to build is something similar to Spotify Wrapped. Since we already created a music player as our final project for our EMTECH subject, we were able to add songs and track which ones are played the most. However, Spotify Wrapped takes this a step further by turning listening data into a fun and engaging experience with animations, summaries, and insights like the types of songs users listened to throughout the year. I’m really curious about how all that data is collected and transformed into something personal and visually appealing. Learning how this works would help me understand more advanced logic and how data can be used creatively to enhance the user experience.</p>
        
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}