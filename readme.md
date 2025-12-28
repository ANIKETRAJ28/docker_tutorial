## Manual Installation

- Install nodejs locally
- Clone this repository
- Run `npm install` to install dependencies
- Spin the db container with `docker run -p 5432:5432 -d -e POSTGRES_PASSWORD=postgres postgres`
- Create the `.env` file and add the db url `DATABASE_URL=postgres://postgres:postgres@localhost:5432/postgres/mydb?schema=public`
- Run `npx prisma migrate dev`
- Run `npx prisma generate`
- Run `npm run build`
- Run `npm run dev`

## Docker Installation

- Install docker locally
- Clone this repository
- Create a network with `docker network create my_network`
- Create a volume with `docker volume create my_volume`
- Spin db container with `docker run --name my_db --network my_network -v my_volume:/var/lib/postgresql -p 5432:5432 -d -e POSTGRES_PASSWORD=postgres postgres`
- Build the server container with `docker build -t my_app .`
- Spin the server container with `docker run --name my_server --network my_network -d -p 3000:3000 my_app`
- Migrate the database with `docker exec -it my_server npx prisma migrate deploy`

## Docker Compose Installation

- Install docker locally
- Spin the containers with `docker-compose up`
