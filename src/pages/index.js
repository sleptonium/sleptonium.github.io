import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout description="A working notebook on AI, systems and quantitative finance.">
      <main className={styles.page}>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>Sleptonium</p>
          <Heading as="h1" className={styles.title}>
            A working notebook on AI, systems and quantitative&nbsp;finance.
          </Heading>
          <p className={styles.lede}>
            Notes I keep for myself, published selectively. Everything here is
            something I went back to more than once — references I rely on,
            rather than a feed of everything I happened to read.
          </p>
          <p className={styles.actions}>
            <Link to="/docs" className={styles.action}>
              Read the notes <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      </main>
    </Layout>
  );
}
