import React from "react";
import "./Services.css";
import { BiCheck } from "react-icons/bi";

const Services = () => {
  return (
    <section className="services-section" id="services">
      <h2>Services</h2>
      <div className="service">
        <article>
          <div className="service-head">
            <h3>2D & 3D Drafting, Modeling & Visualization</h3>
          </div>
          <ul className="services-list">
            <li>
              <BiCheck className="service-list-icon" />
              <p>Floor plans, elevations, sections</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Site plans and layout drawings</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>3D architectural modeling</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Mechanical part modeling</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Interior and exterior renderings</p>
            </li>
          </ul>
        </article>

        <article>
          <div className="service-head">
            <h3>CAD conversion & Construction documentation</h3>
          </div>
          <ul className="services-list">
            <li>
              <BiCheck className="service-list-icon" />
              <p>Paper to CAD conversion</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Raster to vector tracing</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>PDF to DWG conversion</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Detailed construction drawings</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Permits and approval drawings</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Working drawings for contractors</p>
            </li>
          </ul>
        </article>

        <article>
          <div className="service-head">
            <h3>Product Design & Prototyping</h3>
          </div>
          <ul className="services-list">
            <li>
              <BiCheck className="service-list-icon" />
              <p>Mechanical components</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Furniture and fixtures</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Industrial design concepts</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>AutoLISP scripting</p>
            </li>
            <li>
              <BiCheck className="service-list-icon" />
              <p>Custom tool palettes</p>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default Services;
