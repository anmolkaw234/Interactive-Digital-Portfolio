import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                About Me
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-8" />
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm a passionate full-stack developer with over 5 years of experience 
                creating digital solutions that blend creativity with functionality. 
                My journey began with a curiosity for how things work on the web.
              </p>
              
              <p>
                I specialize in modern JavaScript frameworks, particularly React and Node.js, 
                and have a keen eye for design and user experience. I believe that great 
                software not only works flawlessly but also feels intuitive and delightful to use.
              </p>

              <p>
                When I'm not coding, you'll find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              {['Problem Solver', 'Team Player', 'Continuous Learner', 'Creative Thinker'].map((trait) => (
                <span
                  key={trait}
                  className="skill-badge"
                >
                  {trait}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right content - Stats */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="portfolio-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-8 text-center">Experience</h3>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { number: '5+', label: 'Years Experience' },
                  { number: '50+', label: 'Projects Completed' },
                  { number: '20+', label: 'Happy Clients' },
                  { number: '3', label: 'Technologies Mastered' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                      className="text-3xl md:text-4xl font-bold text-gradient mb-2"
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div variants={itemVariants} className="portfolio-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">Current Focus</h3>
              <div className="space-y-3">
                {[
                  'Building scalable web applications',
                  'Exploring AI integration in web development', 
                  'Contributing to open-source projects',
                  'Mentoring junior developers',
                ].map((focus, index) => (
                  <motion.div
                    key={focus}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{focus}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;