import React, { useEffect, useState, useContext } from "react";
import "prismjs/themes/prism-tomorrow.css";
import EditorModule from "react-simple-code-editor";
import prism, { highlight } from "prismjs";
import axios from "axios";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { AuthContext } from "../context/AuthContext";




const CodePanel = () => {

    const { user } = useContext(AuthContext);

    const Editor = EditorModule.default;

    const [code, setCode] = useState(`function sum(){
    return a + b;
}`);

    const [review, setReview] = useState("");

    useEffect(() => {
        prism.highlightAll();
    }, []);

    async function reviewCode() {
        console.log("Button was clicked");
        setReview("Checking your code....");

        try {
            const response = await axios.post("http://localhost:3000/ai/get-review", {
                code,
            });

            setReview(response.data);
        } catch (err) {
            console.log(err.response?.status);
            console.log(err.response?.data);
        }
    }
    return (
        <>


            {
                user ? (
                    <>
                        <div className="app">
                            <div className="left">
                                <div className="code">
                                    <Editor
                                        value={code}
                                        onValueChange={(code) => setCode(code)}
                                        highlight={(code) =>
                                            prism.highlight(code, prism.languages.javascript, "javascript")
                                        }
                                        padding={10}
                                        style={{
                                            fontFamily: '"Fira code", "Fira Mono", monospace',
                                            fontSize: 16,
                                            border: "1px solid #ddd",
                                            borderRadius: "5px",
                                            height: "100%",
                                            width: "100%",
                                        }}
                                    />
                                </div>

                                <button onClick={reviewCode}>Review</button>
                            </div>
                            <div className="right">
                                <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="welcome-home">
                        <h1>Welcome to the Code Reviewer</h1>
                        <p>You can analyze and check wheather your code is correct or not and make you code much more optimized and fast.</p>
                        <p>Signup to start your journey</p>
                    </div>
                )
            }


        </>
    );
}

export default CodePanel