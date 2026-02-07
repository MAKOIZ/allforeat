import { Sequelize } from 'sequelize'

const sequelize = new Sequelize('allforeat', 'root', '', {
  host: 'localhost',
  dialect: 'mariadb'
});

export { sequelize } 