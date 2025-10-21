import bcrypt from "bcrypt"

export class Bcrypt {

    async hashPassword(password: string) {
        return await bcrypt.hash(password, 'eqweqwe')
    }

    async comparePassword(input: string, original: string) {
        return await bcrypt.compare(input, original)
    }
}