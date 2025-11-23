import { StatusCodes } from 'http-status-codes'

const createNew = (req, res, next) => {
  try {
    console.log('req.body:', req.body)
    console.log('req.query:', req.query)
    console.log('req.params:', req.params)
    console.log('req.files', req.files)
    console.log('req.cookies:', req.cookies)
    console.log('req.jwtDecoded:', req.jwtDecoded)

    // Điều hướng dữ liệu sang tầng Service

    //Có kết quả thì trả về
    res.status(StatusCodes.CREATED).json({ message: 'POST from Validation: API create new board' })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      errors: error.message
    })
  }
}

export const boardController = {
  createNew
}
