import styles from './SectionTitle.module.css'

function SectionTitle({ title, description }) {
  return (
    <div className={styles.wrapper}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionTitle
