import BoardGame from "../models/BoardGame.js";
import fileService from "../services/fileService.js";

class BoardGameController {
  async GetAll(req, res) {
    try {
      const boardGames = await BoardGame.find();
      res.status(200).json(boardGames);
    } catch (err) {
      res.status(400).json("Ошибка при получении настольных игр: " + err.message);
    }
  }

  async GetOne(req, res) {
    try {
      const { id } = req.params;
      const boardGame = await BoardGame.findById(id);
      res.status(200).json(boardGame);
    } catch (err) {
      res.status(400).json("Ошибка при получении настольной игры: " + err.message);
    }
  }

  async Create(req, res) {
    try {
      let filesPath = [];
      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];
        for (const file of files) {
          const checkFile = await fileService.saveFile(file);
          if (!checkFile) {
            return res.send("Ошибка при добавлении файлов: " + checkFile);
          }
          filesPath.push(checkFile);
        }
      }
      const { title, playersMin, playersMax, ageLimit, price, categoryId } = req.body;
      const boardGame = await BoardGame.create({
        title,
        playersMin,
        playersMax,
        ageLimit,
        price,
        images: filesPath,
        categoryId
      });
      res.status(200).json(boardGame);
    } catch (err) {
      res.status(400).json("Ошибка при создании настольной игры: " + err.message);
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const { title, playersMin, playersMax, ageLimit, price, categoryId } = req.body;
      const updatedBoardGame = await BoardGame.findByIdAndUpdate(
        id,
        { title, playersMin, playersMax, ageLimit, price, categoryId },
        { new: true }
      );
      if (!updatedBoardGame) {
        return res.status(404).json("Такой настольной игры не существует!");
      }
      res.status(200).json(updatedBoardGame);
    } catch (err) {
      res.status(400).json("Ошибка при обновлении настольной игры: " + err.message);
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;
      const deletedBoardGame = await BoardGame.findByIdAndDelete(id);
      if (!deletedBoardGame) {
        return res.status(404).json("Такой настольной игры не существует!");
      }
      res.status(200).json("Настольная игра успешно удалена!");
    } catch (err) {
      res.status(400).json("Ошибка при удалении настольной игры: " + err.message);
    }
  }
}

export default new BoardGameController();
