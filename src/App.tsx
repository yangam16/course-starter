const education = [
  {
    school: '北京理工大学',
    college: '机电学院',
    program: '机械工程 智能机器人与系统方向',
    degree: '硕士（推免）',
    dates: '2019.09 – 2022.06',
  },
  {
    school: '北京理工大学',
    college: '机电学院',
    program: '机械工程 机械电子工程',
    degree: '本科',
    dates: '2015.09 – 2019.06',
  },
]

const experience = [
  {
    company: '菲亚兰德智能（深圳）有限公司',
    role: '算法工程师',
    dates: '2025.07—至今',
    description:
      '主要负责户外割草机器人多传感器感知算法研发，包括 LiDAR 点云障碍感知、视觉 BEV 近场补盲、LiDAR/RGB/ToF 标定与融合、充电桩检测定位，以及 RK3576 端侧实时性能优化。具备从算法设计、工程实现到产品落地的完整经验，部分感知及定位方案已实现量产。',
  },
  {
    company: '蘑菇车联信息科技有限公司',
    role: '感知算法高级工程师',
    dates: '2022.07—2025.04',
    description:
      '主要负责车路协同场景下的 Camera/LiDAR/Radar 多传感器融合与 3D 目标跟踪算法研发，主导目标关联、轨迹管理及实时性能优化，参与 BEV 多模态融合技术预研和长尾场景分析。融合跟踪全链路延迟低于 200ms，显著提升远距离目标定位精度，相关方案已在多个城市规模化部署，曾获公司年度“技术黑马奖”。',
  },
]

const projects = [
  {
    name: '户外机器人多传感器环境感知',
    dates: '2025.07 – 至今',
  },
  {
    name: '路侧视角下多模态融合三维目标感知',
    dates: '2022.07 – 2025.04',
  },
  {
    name: '地库泊车感知与定位（个人学习项目）',
    dates: '2025.01 – 2025.05',
  },
  {
    name: '自主移动式智能割胶机器人',
    dates: '2020.09 – 2022.05',
  },
]

export default function App() {
  return (
    <>
      <nav className="sidebar" aria-label="页面导航">
        <ul className="sidebar__list">
          <li><a href="#intro">基本信息</a></li>
          <li><a href="#education">教育经历</a></li>
          <li><a href="#experience">工作经历</a></li>
          <li><a href="#projects">项目</a></li>
        </ul>
      </nav>

      <main className="page">
        <header className="hero" id="intro">
          <h1 className="hero__name">王洋</h1>
          <a className="hero__action" href="#projects">
            查看项目
          </a>
        </header>

        <section className="profile-section" id="education" aria-labelledby="education-title">
          <h2 className="profile-section__title" id="education-title">
            教育
          </h2>
          <ul className="profile-section__list">
            {education.map((entry) => (
              <li className="entry" key={entry.degree}>
                <div className="entry__heading">
                  <h3 className="entry__title">{entry.school}</h3>
                  <p className="entry__date">{entry.dates}</p>
                </div>
                <p className="entry__detail">
                  {entry.college} · {entry.program} · {entry.degree}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="profile-section" id="experience" aria-labelledby="experience-title">
          <h2 className="profile-section__title" id="experience-title">
            工作经历
          </h2>
          <ul className="profile-section__list">
            {experience.map((entry) => (
              <li className="entry" key={entry.company}>
                <div className="entry__heading">
                  <h3 className="entry__title">{entry.company}</h3>
                  <p className="entry__date">{entry.dates}</p>
                </div>
                <p className="entry__detail">{entry.role}</p>
                <p className="entry__description">{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="profile-section" id="projects" aria-labelledby="projects-title">
          <h2 className="profile-section__title" id="projects-title">
            项目
          </h2>
          <ul className="profile-section__list">
            {projects.map((project) => (
              <li className="entry" key={project.name}>
                <h3 className="entry__title">{project.name}</h3>
                <p className="entry__date">{project.dates}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="page-footer">
        风格参考：<a href="https://html5up.net/uploads/demos/hyperspace/">Hyperspace by HTML5 UP</a>
      </footer>
    </>
  )
}
