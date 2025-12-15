import React, { FC, useState, useEffect } from "react";

import { RouteComponentProps } from "@reach/router";
import { IUserProps } from "../dtos/user.dto";
import { UserCard } from "../components/users/user-card";
import { CircularProgress } from "@mui/material";

import { BackendClient } from "../clients/backend.client";

const backendClient = new BackendClient();

export const DashboardPage: FC<RouteComponentProps> = () => {
  const [users, setUsers] = useState<IUserProps[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<IUserProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDataAlreadyFetched, setIsDataAlreadyFetched] = useState(false);

  //TODO debounce
  const onChangeSearch = (e: any) => {
    const term = e.target.value;

    if(!term) {
      console.log('no term users', users);
      setFilteredUsers([...users]);
    }
    
    setSearchTerm(term);
  };

  const onClickSearch = () => {
    fetchData();
  };

  const fetchData = async () => {
    try {
      const result = await backendClient.getAllUsers(searchTerm);
      
      if(!isDataAlreadyFetched) {
        setUsers(result.data);
      }

      setFilteredUsers(result.data);
    } catch (error) {
      console.log("error", error);
    } finally {
      setIsLoading(false);
      setIsDataAlreadyFetched(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ paddingTop: "30px" }}>
      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}
      >
        <input type="text" onChange={onChangeSearch} />
        <button onClick={onClickSearch}>Search</button>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress size="60px" />
          </div>
        ) : (
          <div>
            {filteredUsers.length
              ? filteredUsers.map((user) => {
                  return <UserCard key={user.id} {...user} />;
                })
              : null}
          </div>
        )}
      </div>
    </div>
  );
};
