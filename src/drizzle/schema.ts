import {pgTable,uuid} from "drizzle-orm/pg-core"
export const UserTable=pgTable("user",{
    id: uuid("id").primaryKey().defaultRandom(),
    
})