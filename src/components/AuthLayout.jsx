import styles from './AuthLayout.module.css'

const restaurants = [
  { name: 'Starbucks',  img: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=300&q=80' },
  { name: 'McDonalds',  img: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=300&q=80' },
  { name: 'Burger King',img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80' },
  { name: 'KFC',        img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&q=80' },
  { name: 'Pizza',      img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80' },
  { name: 'Cafe',       img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&q=80' },
  { name: 'Restaurant', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&q=80' },
  { name: 'Subway',     img: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&q=80' },
  { name: 'Bakery',     img: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=300&q=80' },
  { name: 'Sushi',      img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&q=80' },
  { name: 'Tacos',      img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&q=80' },
  { name: 'Diner',      img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=300&q=80' },
]

export default function AuthLayout({ children }) {
  return (
    <div className={styles.container}>
      {/* Left Panel */}
      <div className={styles.left}>

        {/* Single collage box */}
        <div className={styles.collageBox}>
          <div className={styles.grid}>
            {restaurants.map((r, i) => (
              <div key={i} className={styles.card}>
                <img src={r.img} alt={r.name} className={styles.cardImg} />
              </div>
            ))}
          </div>
          <div className={styles.leftText}>
          <h2>Manage your franchise<br />business with us.</h2>
          <p>Explore top-rated franchise options tailored to your investment goals</p>
          <div className={styles.dots}>
            <span className={styles.dotActive}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
          </div>
        </div>
        </div>
       
      </div>

      {/* Right Panel */}
      <div className={styles.right}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>F</div>
          <h1 className={styles.logoText}>Franchise Partner</h1>
        </div>
        <div className={styles.form}>
          {children}
        </div>
      </div>
    </div>
  )
}
