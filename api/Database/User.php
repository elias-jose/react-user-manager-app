<?php 


class User extends Connect
{

	private $conexao;
	
	function __construct()
	{
		$this->conexao = $this->connect();
	}

	public function verifyEmail (string $email) // verifyID
	{
		$query = "SELECT id FROM users WHERE email = :email";
		$stmt = $this->conexao->prepare($query);
		$stmt->bindParam(":email", $email);

		$stmt->execute();

		if ($stmt->rowCount() > 0) {
			return true;
		} else {
			return false;
		}
	}

	public function verifyID (int|string $id) 
	{
		$query = "SELECT email FROM users WHERE id = :id";
		$stmt = $this->conexao->prepare($query);
		$stmt->bindParam(":id", $id);

		$stmt->execute();

		if ($stmt->rowCount() > 0) {
			return true;
		} else {
			return false;
		}
	}

	public function Create (string $name, string $email)
	{

		$query = "INSERT INTO users set nome = :name, email = :email";
		$stmt = $this->conexao->prepare($query);
		$stmt->bindParam(":name", $name);
		$stmt->bindParam(":email", $email);

		$result = $stmt->execute();

		if ($result) {
			return true;
		} else {
			return false;
		}
	}

	public function Listar ()
	{

		$query = "SELECT * FROM users";
		$stmt = $this->conexao->prepare($query);

		$stmt->execute();

		if ($stmt->rowCount() > 0) {
			return $stmt->fetchAll(pdo::FETCH_ASSOC);
		} else {
			return false;
		}

	}

	public function Detail (int|string $id)
	{

		$query = "SELECT id, nome, email, created_at FROM users where id = ?";
		$stmt = $this->conexao->prepare($query);

		$stmt->execute([$id]);

		if ($stmt->rowCount() > 0) {
			return $stmt->fetchAll(pdo::FETCH_ASSOC);
		} else {
			return false;
		}

	}

	public function GetDetail (int|string $id)
	{

		$query = "SELECT nome, email FROM users where id = ?";
		$stmt = $this->conexao->prepare($query);

		$stmt->execute([$id]);

		if ($stmt->rowCount() > 0) {
			return $stmt->fetchAll(pdo::FETCH_ASSOC);
		} else {
			return false;
		}

	}

	public function Update (int $id, string $name, string $email)
	{
		$query = "UPDATE users SET nome = :name, email = :email WHERE id = :id";
		$stmt = $this->conexao->prepare($query);

		$stmt->bindParam(":name", $name);
		$stmt->bindParam(":email", $email);
		$stmt->bindParam(":id", $id);

		$result = $stmt->execute();

		if ($result) {
			return true;
		} else {
			return false;
		}

	}

	public function Delete (int $id)
	{
		$query = "DELETE FROM users WHERE id = :id";
		$stmt = $this->conexao->prepare($query);
		$stmt->bindParam(":id", $id);

		$result = $stmt->execute();

		if ($result) {
			return true;
		} else {
			return false;
		}
	}


}