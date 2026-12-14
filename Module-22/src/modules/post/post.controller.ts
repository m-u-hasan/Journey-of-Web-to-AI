import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { postService } from "./post.service";
import { sendResponse } from "../../utils/sendResponse";
import httpSatus from "http-status"
import { error } from "node:console";
import { send } from "node:process";


const createPost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;

    const payload = req.body;

    const result = await postService.createPost(payload, id as string);


    sendResponse(res, {
        success: true,
        statusCode: httpSatus.CREATED,
        message: "Post Created Successfully",
        data: result
    })

})


const getAllPosts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const result = await postService.getAllPosts();

    sendResponse(res, {
        success: true,
        statusCode: httpSatus.OK,
        message: "Get all post successfully",
        data: result
    })
})

const getPostById = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const postId = req.params.postId;
    if (!postId) {
        throw new Error("Post ID Required in params")
    }
    const result = await postService.getPostById(postId as string)

    sendResponse(res, {
        success: true,
        statusCode: httpSatus.OK,
        message: "Post rettrived success",
        data: result
    })
})

const updatePost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const authorId = req.user?.id;
    const isAdmin = req.user?.role === "ADMIN";

    const postId = req.params.postId;
    if (!postId) {
        throw new Error("Post ID Required in params")
    }
    const payload = req.body;

    const result = await postService.updatePost(postId as string, payload, authorId as string, isAdmin)
    sendResponse(res, {
        success: true,
        statusCode: httpSatus.OK,
        message: "Post updated successfully",
        data: result
    })
})


const deletePost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const authorId = req.user?.id;
    const isAdmin = req.user?.role === "ADMIN";

    const postId = req.params.postId;
    if (!postId) {
        throw new Error("Post ID Required in params")
    }
    const payload = req.body;

    const result = await postService.deletePost(postId as string, authorId as string, isAdmin)
    sendResponse(res, {
        success: true,
        statusCode: httpSatus.OK,
        message: "Post Deleted successfully",
        data: null
    })
})

const getPostsStats = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const result = await postService.getPostsStats();

        sendResponse(res, {
            success: true,
            statusCode: httpSatus.OK,
            message: "Post stats retrived Successfully",
            data: result
        })
})

const getMyPosts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const authorId = req.user?.id;

    const result = await postService.getMyPosts(authorId as string);

    sendResponse(res, {
        success: true,
        statusCode: httpSatus.OK,
        message: "myPosts retrived successfully",
        data: result
    })
})

export const postController = {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    getPostsStats,
    getMyPosts
}