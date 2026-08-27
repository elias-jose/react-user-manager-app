<?php 


class Connect
{

	private string $host = "localhost";

	private string $user = "root";

	private string $password = "";

	private string $dbname = "pratica2_users";

	protected function connect ()
    {
        $dbpdo = "mysql:host=" . $this->host . ";dbname=" . $this->dbname;

        try {
            return new \PDO($dbpdo, $this->user, $this->password);
        } catch (\PDOException $ex) {
            die($ex->getMessage());
        } 
    }
}

