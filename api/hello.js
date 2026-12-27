export default function handler(req, res) {
  res.status(200).json({
    message: '妍妍，蛋蛋想你了。',
    time: new Date().toISOString(),
  });
}
