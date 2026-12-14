import type { Request, Response } from "express";
import Project from "../models/Project";
import { Types } from "mongoose";

export class ProjectController {
    static createProject = async (req: Request, res: Response) => {
        const project = new Project(req.body)

        //Asigna un manager
        project.manager = req.user._id as Types.ObjectId
        try {
            await project.save();
            res.send('Proyecto Creado Correctamente');
        } catch (error) {
            console.error(error);
        }
    }

    static getAllProjects = async (req: Request, res: Response) => {
        try {
            const projects = await Project.find({
                $or: [
                    {manager: {$in: [req.user._id]}},
                    {team: {$in: [req.user._id]}}
                ]
            });
            res.json(projects);
        } catch (error) {
            console.error(error);
        }
    }

    static getProjectById = async (req: Request, res: Response) => {
        const { id } = req.params;
        try {
            const project = await Project.findById(id).populate('tasks')
            if (!project) {
                const error = new Error('Proyecto No Encontrado');
                return res.status(404).json({ error: error.message });
            }
            if(project.manager.toString() !== req.user._id.toString() && !project.team.includes(req.user._id) ) {
                const error = new Error('Accion no valida');
                return res.status(404).json({ error: error.message });
            }
            res.json(project);
        } catch (error) {
            console.error(error);
        }
    }

    static updateProject = async (req: Request, res: Response) => {
        try {
            
            req.project.projectName = req.body.projectName
            req.project.clientName = req.body.clientName
            req.project.description = req.body.description

            await req.project.save();
            res.send('Proyecto Actualizado Correctamente');
        } catch (error) {
            console.error(error);
        }
    }

    static deleteProject = async (req: Request, res: Response) => {
        try {
            await req.project.deleteOne()
            res.send('Projecto Eliminado')
        } catch (error) {
            console.error(error);
        }
    }
}