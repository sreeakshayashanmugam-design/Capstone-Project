import './App.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./visitor/home";
import ResourceList from "./visitor/resourcelist";
import ResourceDetail from "./visitor/resourcedetails";
import AddResource from "./admin/addresource";
import Login from "./admin/login";
import AdminDashboard from "./admin/dashboard";
import EditResource from './admin/editresource';

import {
    addResourcesToDB,
    fetchAllResources,
    deleteResourcesToDB,
    findbyidResources,
    fetchResourcesByTitle,
    updateResourcesToDB
} from './service/apiService';

function App() {
    const [resources, setResources] = useState([]);

    useEffect(() => {
        doLoadResources();
    }, []);

    const doLoadResources = async () => {
        try {
            const allResources = await fetchAllResources();
            console.log(allResources.data);
            setResources(allResources.data);
        } catch (error) {
            console.log("Load Error:", error.response?.data);
        }
    };

    const addResources = async (newResources) => {
        try {
            const result = await addResourcesToDB(newResources);
            console.log(result.data);
            setResources([...resources, result.data]);
        } catch (error) {
            console.log("Add Error:", error.response?.data);
        }
    };

    const deleteResources = async (id) => {
        try {
            if (!id) {
                console.log("Resource ID is missing!");
                return;
            }
            await deleteResourcesToDB(id);
            const updated = resources.filter(
                resource => resource._id !== id
            );
            setResources(updated);
        } catch (error) {
            console.log("Delete Error:", error.response?.data);
        }
    };

    const updateResource = async (id, updatedResource) => {
        try {
            const result = await updateResourcesToDB(id, updatedResource);
            const updated = resources.map(resource =>
                resource._id === id ? result.data : resource
            );
            setResources(updated);
        } catch (error) {
            console.log("Update Error:", error.response?.data);
        }
    };

    const findResourcesById = async (id) => {
        const result = await findbyidResources(id);
        return result.data;
    };

    const searchResourcesByTitle = async (title) => {
        try {
            const result = await fetchResourcesByTitle(title);
            return result.data;
        } catch (error) {
            console.log("Search Error:", error.message);
            return [];
        }
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/resources" element={<ResourceList findbytitle={searchResourcesByTitle} resources={resources} />} />
                <Route path="/resourcedetails/:id" element={<ResourceDetail findbyid={findResourcesById} />} />
                <Route path="/add" element={<AddResource addResources={addResources} />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<AdminDashboard resources={resources} deleteResources={deleteResources} />} />
                <Route path="/edit/:id" element={<EditResource findbyid={findResourcesById} updateResources={updateResource} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
