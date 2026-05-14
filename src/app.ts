import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import fileUpload from 'express-fileupload'
import cookieParser from 'cookie-parser'

import appRoutes from '@/app/router'

const app = express()

// eslint-disable-next-line no-undef
app.set('port', process.env.PORT || 8003)
app.use(express.static('public'))
app.use(bodyParser.json({ limit: '5mb' }))
app.use(cors())
app.use(cookieParser())
app.use(
    fileUpload({ limits: { fileSize: 5 * 1024 * 1024 }, safeFileNames: false, abortOnLimit: true })
)

app.use('/api', appRoutes)

export default app
